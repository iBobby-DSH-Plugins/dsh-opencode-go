import type { ConfigForm } from '@deepseek-ai/dsh-client-ui-settings/client'
import { createSnapshotStore } from '@deepseek-ai/dsh-client-store'
import { useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react'
import { PROVIDER_ID, previewRefOf, accountModeOf, visibleAccounts, enabledAccounts, type GoSessionAccount, type OpencodeGoSettings } from '../../shared/contracts.ts'
import type { createSessionRemote } from '../remotes.ts'
import { useSettingsSnapshot } from './usage-shared.tsx'
import { AccountSelect } from '../AccountSelect.tsx'
import type { UsagePillProps } from './UsagePill.tsx'

interface Conversation {
  id: string
  account?: GoSessionAccount
}

export function createConversationUsage(sessions: ReturnType<typeof createSessionRemote>, settings: ConfigForm<OpencodeGoSettings>) {
  const activeConversation = createSnapshotStore<Conversation | undefined>(undefined, { flush: 'sync' })
  const mountedComposers = new Map<object, Conversation>()
  const publishConversation = () => activeConversation.set([...mountedComposers.values()].at(-1))

  function ConversationUsage({ sessionId, ...props }: UsagePillProps & { sessionId: string }) {
    const version = useRef(0)
    const [snapshot, setSnapshot] = useState<Conversation>()
    const config = useSettingsSnapshot(settings)
    const follow = config.status === 'ready' && config.value?.enabled !== false
    const directory = useSyncExternalStore(props.directory.subscribe, props.directory.getSnapshot, props.directory.getSnapshot)
    const [failed, setFailed] = useState(false)
    useLayoutEffect(() => {
      const token = {}
      const update = (account?: GoSessionAccount) => {
        const next = { id: sessionId, account }
        mountedComposers.set(token, next)
        setSnapshot(next)
        publishConversation()
      }
      update()
      const stop = follow ? sessions.follow(sessionId, update) : undefined
      return () => {
        version.current++
        stop?.()
        mountedComposers.delete(token)
        publishConversation()
      }
    }, [sessionId, follow])

    const single = accountModeOf(config.value ?? {}) === 'single'
    const writable = config.writable && config.status === 'ready'
    const select = async (ref: string): Promise<boolean> => {
      const current = settings.getSnapshot()
      const cfg = current.value ?? {}
      if (single !== (accountModeOf(cfg) === 'single') || (single && !current.writable)) return false
      const accounts = single ? visibleAccounts(cfg) : enabledAccounts(cfg)
      if (!accounts.some(account => account.apiKeyEnv === ref)) return false
      const request = ++version.current
      try {
        const applied = await (single ? sessions.changeGlobal({ kind: 'select-single-account', ref }) : sessions.select(sessionId, ref))
        return applied && request === version.current
      } catch { return false }
    }
    const account = snapshot?.id === sessionId ? snapshot.account : undefined
    const accounts = single ? visibleAccounts(config.value ?? {}) : enabledAccounts(config.value ?? {})
    if (!follow || directory.current?.provider !== PROVIDER_ID || accounts.length < 2) return null
    const value = !single && account ? account.ref : previewRefOf(config.value ?? {})
    return <>
      <AccountSelect accounts={accounts} value={value} size="sm" label={props.t('analyticsAccountShort')}
        ariaLabel={props.t('accountSwitchAction')} defaultName={props.t('accountDefault')} disabledLabel={props.t('poolOff')}
        disabled={single && !writable} onChange={ref => { setFailed(false); void select(ref).then(ok => setFailed(!ok)) }} />
      {failed ? <span role="alert">{props.t('accountSwitchFailed')}</span> : null}
    </>
  }
  return { activeConversation, ConversationUsage }
}
