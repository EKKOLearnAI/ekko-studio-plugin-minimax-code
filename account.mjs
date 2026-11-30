import { childEnvironment, engineTerminalCommand } from './engine.mjs'

// The native TUI's /status includes plan credits and reset windows for the current region.
export function miniMaxQuota(engine) {
  return { windows: [], terminalCommand: engineTerminalCommand(engine, childEnvironment().MINIMAX_DATA_DIR), terminalHint: '/status' }
}
