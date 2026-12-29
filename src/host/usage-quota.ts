import { usedPercent } from '../shared/formatters.ts'
import type { Context } from '@deepseek-ai/cordis'
import { DISPLAY_NAME, PROVIDER_ID, enabledAccounts, previewRefOf, USAGE_WINDOWS, type GoUsage, type OpencodeGoConfig } from '../shared/contracts.ts'
import type { GoUsageService } from './usage.ts'

type Reader = (ref: string, signal: AbortSignal) => Promise<GoUsage>
type Config = Pick<OpencodeGoConfig, 'accounts' | 'accountMode' | 'singleAccountId' | 'apiKeyEnv' | 'enabled' | 'baseURL' | 'proxyURL'>

export function goQuotaSource(current: () => Config, read: Reader) {
  let generation = 0
  let previous = ''
  function revision() {
    const cfg = current()
    // Compare local routing inputs only. Never publish references, account ids or URLs.
    const next = JSON.stringify([cfg.enabled, cfg.baseURL, cfg.proxyURL, cfg.accountMode, cfg.singleAccountId, cfg.apiKeyEnv, cfg.accounts])
    if (previous !== next) { generation++; previous = next }
    return String(generation)
  }
  const source = {
    id: PROVIDER_ID, displayName: DISPLAY_NAME, protocolVersion: 1 as const,
    providerRoutes: [PROVIDER_ID], revision,
    async read({ signal }: { signal: AbortSignal }) {
      signal.throwIfAborted()
      const cfg = current()
      const active = previewRefOf(cfg)
      const rows = cfg.enabled === false ? [] : [...enabledAccounts(cfg)]
      rows.sort((a, b) => Number(b.apiKeyEnv === active) - Number(a.apiKeyEnv === active))
      const observedAt = Date.now()
      const accounts = await Promise.all(rows.map(async account => {
        // Use the configured position, not the active-first order or a user-entered identifier.
        const position = cfg.accounts.findIndex(row => row.id === account.id) + 1
        const id = 'go-' + position
        const identity = { id, ...(rows.length > 1 ? { label: 'Go #' + position } : {}) }
        try {
          const usage = await read(account.apiKeyEnv, signal)
          signal.throwIfAborted()
          const windows = USAGE_WINDOWS.map(key => ({
            id: key === 'rolling' ? 'primary' : key,
            label: key === 'rolling' ? '5h' : key,
            usedPercent: usedPercent(usage[key]),
            resetsAt: Date.parse(usage[key].resetsAt),
            ...(key === 'monthly' ? {} : { windowSeconds: key === 'weekly' ? 604800 : 18000 }),
          }))
          return { ...identity, status: 'ok', windows }
        } catch (error) {
          signal.throwIfAborted()
          const failure = error as { details?: { missingCredential?: boolean }; message?: string } | null
          const message = failure?.message ?? ''
          const status = failure?.details?.missingCredential ? 'not-configured'
            : /\(HTTP 429\)/.test(message) ? 'rate-limited'
              : /\(HTTP 40[13]\)/.test(message) ? 'unauthorized'
                : message.startsWith('Invalid OpenCode Go usage response') ? 'invalid-response' : 'unavailable'
          return { ...identity, status, windows: [] }
        }
      }))
      return { observedAt, accounts }
    },
  }
  return {
    source,
    credentialChanged(ref?: string) {
      if (ref === undefined || current().accounts.some(a => a.apiKeyEnv === ref)) generation++
    },
  }
}

interface Registry { protocolVersion: number; register(source: ReturnType<typeof goQuotaSource>['source']): () => void }
export function installGoQuota(ctx: Context, current: () => Config) {
  ctx.inject(['usageQuota', 'opencodeGoUsage'], ready => {
    const registry = ready.get('usageQuota') as Registry | undefined
    if (registry?.protocolVersion !== 1) return
    const usage = ready.get('opencodeGoUsage') as GoUsageService
    const { source, credentialChanged } = goQuotaSource(current, (ref, signal) => usage.readQuota(ref, signal))
    ready.on('credentials/reference-updated', credentialChanged)
    ready.inject(['credentials'], child => {
      const invalidate = () => credentialChanged()
      invalidate()
      child.effect(() => invalidate)
    })
    ready.effect(() => {
      try { return registry.register(source) }
      catch { ready.logger.warn('OpenCode Go quota source registration failed'); return () => {} }
    })
  })
}
