import type { Context } from '@deepseek-ai/cordis'
import type { Agent, AssistantStreamFrame } from '@deepseek-ai/dsh-agent'
import type { ApprovalOutcome } from '@deepseek-ai/dsh-user-approval'
import type { ApprovalRequestEvent } from '@deepseek-ai/dsh-user-approval/types'
import type { AskUserQuestionAnswer } from '@deepseek-ai/dsh-user-questions'
import type { AskUserQuestionRequestEvent } from '@deepseek-ai/dsh-user-questions/types'
import type { Session, SessionEvent } from '@deepseek-ai/dsh-session'

export interface HarnessRuntimeEvents {
  onAgentCreated(agent: Agent): void
  onAgentDisposed(agent: Agent): void
  onAgentStatus(agent: Agent, status: 'idle' | 'running'): void
  onSessionEvent(session: Session, event: SessionEvent): void
  onAssistantStream?(agent: Agent, frame: AssistantStreamFrame): void
  onAgentError(agent: Agent, error?: unknown): void
  onApprovalRequest?(request: ApprovalRequestEvent, next: () => Promise<ApprovalOutcome>): Promise<ApprovalOutcome>
  onUserQuestionRequest?(request: AskUserQuestionRequestEvent, next: () => Promise<AskUserQuestionAnswer>): Promise<AskUserQuestionAnswer>
}

export interface HarnessAdapter {
  roots(): Agent[]
  getAgent(id: Session['id']): Agent | undefined
  isRoot(agent: Agent): boolean
  apiProxy<T>(): T | undefined
  bind(events: HarnessRuntimeEvents): void
}

/** Keeps upstream Harness APIs on one replaceable boundary. */
export class DeepSeekHarnessAdapter implements HarnessAdapter {
  constructor(private readonly ctx: Context) {}

  roots(): Agent[] {
    const registry = this.ctx.agents as unknown as { list?: () => Agent[]; roots?: () => Agent[] }
    const agents = registry.list?.() ?? registry.roots?.() ?? []
    return agents.filter((agent) => this.isRoot(agent))
  }

  getAgent(id: Session['id']): Agent | undefined {
    return this.ctx.agents.get(id)
  }

  isRoot(agent: Agent): boolean {
    const header = (agent as Agent & { session?: { header?: { origin?: unknown; parentSession?: unknown } } }).session?.header
    if (!header) return true
    return header.origin === undefined && header.parentSession === undefined
  }

  apiProxy<T>(): T | undefined {
    return (this.ctx as unknown as { apiProxy?: T }).apiProxy
  }

  bind(events: HarnessRuntimeEvents): void {
    this.ctx.on('agent/created', ({ agent }) => { events.onAgentCreated(agent); return undefined })
    this.ctx.on('agent/disposed', ({ agent }) => { events.onAgentDisposed(agent) })
    this.ctx.on('agent/status', ({ agent, status }) => { events.onAgentStatus(agent, status) })
    this.ctx.on('session/event', (session, event) => { events.onSessionEvent(session, event) })
    this.ctx.on('agent/assistant-stream', ({ agent, frame }) => { events.onAssistantStream?.(agent, frame) })
    this.ctx.on('agent/error', ({ agent, error }) => {
      if (error === undefined) events.onAgentError(agent)
      else events.onAgentError(agent, error)
    })
    this.ctx.on('approval/request', (request, next) => Promise.resolve(events.onApprovalRequest?.(request, next) ?? next()))
    this.ctx.on('user-questions/request', (request, next) => Promise.resolve(events.onUserQuestionRequest?.(request, next) ?? next()))
  }
}
