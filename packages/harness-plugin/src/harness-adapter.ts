import type { Context } from '@deepseek-ai/cordis'
import type { Agent } from '@deepseek-ai/dsh-agent'
import type { Session, SessionEvent } from '@deepseek-ai/dsh-session'

export interface HarnessRuntimeEvents {
  onAgentCreated(agent: Agent): void
  onAgentDisposed(agent: Agent): void
  onAgentStatus(agent: Agent, status: 'idle' | 'running'): void
  onSessionEvent(session: Session, event: SessionEvent): void
  onAgentError(agent: Agent): void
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
    return this.ctx.agents.roots()
  }

  getAgent(id: Session['id']): Agent | undefined {
    return this.ctx.agents.get(id)
  }

  isRoot(agent: Agent): boolean {
    return this.roots().includes(agent)
  }

  apiProxy<T>(): T | undefined {
    return (this.ctx as unknown as { apiProxy?: T }).apiProxy
  }

  bind(events: HarnessRuntimeEvents): void {
    this.ctx.on('agent/created', ({ agent }) => events.onAgentCreated(agent))
    this.ctx.on('agent/disposed', ({ agent }) => events.onAgentDisposed(agent))
    this.ctx.on('agent/status', ({ agent, status }) => events.onAgentStatus(agent, status))
    this.ctx.on('session/event', (session, event) => events.onSessionEvent(session, event))
    this.ctx.on('agent/error', ({ agent }) => events.onAgentError(agent))
  }
}
