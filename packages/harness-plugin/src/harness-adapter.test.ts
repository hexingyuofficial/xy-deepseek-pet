import type { Context } from '@deepseek-ai/cordis'
import type { Agent } from '@deepseek-ai/dsh-agent'
import type { Session, SessionEvent } from '@deepseek-ai/dsh-session'
import { describe, expect, it, vi } from 'vitest'
import { DeepSeekHarnessAdapter, type HarnessRuntimeEvents } from './harness-adapter.js'

describe('DeepSeekHarnessAdapter', () => {
  it('contains agent lookup, API proxy access, and lifecycle event wiring', () => {
    const agent = { id: 'session-1' } as unknown as Agent
    const session = { id: 'session-1' } as unknown as Session
    const sessionEvent = { type: 'turn/start' } as unknown as SessionEvent
    const apiProxy = { events: {} }
    const listeners = new Map<string, (...args: unknown[]) => void>()
    const ctx = {
      agents: {
        roots: vi.fn(() => [agent]),
        get: vi.fn(() => agent),
      },
      apiProxy,
      on: vi.fn((name: string, listener: (...args: unknown[]) => void) => listeners.set(name, listener)),
    } as unknown as Context
    const events: HarnessRuntimeEvents = {
      onAgentCreated: vi.fn(),
      onAgentDisposed: vi.fn(),
      onAgentStatus: vi.fn(),
      onSessionEvent: vi.fn(),
      onAgentError: vi.fn(),
    }
    const adapter = new DeepSeekHarnessAdapter(ctx)

    expect(adapter.roots()).toEqual([agent])
    expect(adapter.getAgent(session.id)).toBe(agent)
    expect(adapter.isRoot(agent)).toBe(true)
    expect(adapter.apiProxy()).toBe(apiProxy)

    adapter.bind(events)
    listeners.get('agent/created')?.({ agent })
    listeners.get('agent/disposed')?.({ agent })
    listeners.get('agent/status')?.({ agent, status: 'running' })
    listeners.get('session/event')?.(session, sessionEvent)
    listeners.get('agent/error')?.({ agent })

    expect(events.onAgentCreated).toHaveBeenCalledWith(agent)
    expect(events.onAgentDisposed).toHaveBeenCalledWith(agent)
    expect(events.onAgentStatus).toHaveBeenCalledWith(agent, 'running')
    expect(events.onSessionEvent).toHaveBeenCalledWith(session, sessionEvent)
    expect(events.onAgentError).toHaveBeenCalledWith(agent)
  })
})
