/// <reference types="vite/client" />

interface GoalmaticRuntimeState {
  status?: string
  context?: { user?: unknown; account?: unknown } | null
}

interface GoalmaticAppBridge {
  state?: GoalmaticRuntimeState
  context?: { user?: unknown; account?: unknown } | null
  execute(operationId: string, input: unknown, options?: Record<string, unknown>): Promise<unknown>
  getAccount?(): Promise<unknown>
  subscribe?(listener: (state: GoalmaticRuntimeState) => void): (() => void) | void
}

interface GoalmaticAuthBridge {
  user?: unknown
  account?: unknown
  config?: { installationAuth?: boolean }
  getUser?(): Promise<unknown>
  onAuthChange?(listener: () => void): (() => void) | void
}

interface Window {
  GoalmaticApp?: GoalmaticAppBridge
  GoalmaticAuth?: GoalmaticAuthBridge
}
