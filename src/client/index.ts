import type {} from '@deepseek-ai/dsh-client-ui-renderer/client'
import type {} from '@deepseek-ai/dsh-client-locale/client'
import type {} from '@deepseek-ai/dsh-client-ui-model-selection/client'
import type {} from '@deepseek-ai/dsh-client-ui-conversation/client'
import type { Context } from '@deepseek-ai/cordis'
import type { ConfigForm } from '@deepseek-ai/dsh-client-ui-settings/client'
import { mountPluginStyles } from './plugin-styles.ts'
import { ComposerUsage, type ComposerUsageProps } from './usage/ComposerUsage.tsx'
import { createConversationUsage } from './usage/ConversationUsage.tsx'
import { hostSchemeOf } from './theme/host-scheme.ts'
import { createGoRemotes, createUsageWatcher } from './remotes.ts'
import { PROFILE_ENTRY_ID, goRemote } from '../shared/contracts.ts'
import type { SessionId } from '@deepseek-ai/dsh-api-remotes/client'
import { OpenCodeGoLink, OpencodeGoSection, type OpencodeGoSectionInjected } from './settings/Section.tsx'
import { GoRowIcon } from './GoMark.tsx'
import { GoPage } from './pages/Page.tsx'
import { setPageTab } from './pages/nav.ts'
import type { PageInjected, PageTab } from './pages/types.ts'
import { BUNDLE_NAME, PAGE_PANEL_ID, PAGE_SIDEBAR_ORDER } from './host-slots.ts'
import { isDshGoIslandContext, watchDshGoIsland } from './dsh-go-context.ts'
import {
  OpencodeGoSectionController,
  type OpencodeGoSettings,
} from './settings/controller.ts'
import { en, zh, type OpencodeGoKey } from './i18n/index.ts'
import type { UsagePillProps } from './usage/UsagePill.tsx'

declare module '@deepseek-ai/dsh-client-ui-slots' {
  interface LocaleNamespaceMap {
    'settings.opencode-go': keyof typeof en
  }
}

const NS = 'settings.opencode-go'

export type { OpencodeGoSectionProps } from './settings/Section.tsx'

export type { OpencodeGoSectionState, OpencodeGoSettings } from './settings/controller.ts'

export { OPENCODE_GO_NS } from './settings/controller.ts'

export type { OpencodeGoKey } from './i18n/index.ts'

export { PAGE_PANEL_ID, PAGE_SIDEBAR_ORDER } from './host-slots.ts'

export type { PageTab } from './pages/types.ts'

export { setPageTab } from './pages/nav.ts'

export const inject = ['slots', 'locale', 'remote', 'remote.credentials', 'theme']

export function apply(ctx: Context): void {
  ctx.effect(() => mountPluginStyles(), 'llm-opencode-go: plugin styles')
  ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'llm-opencode-go: copy dictionaries')
  const mounted = ctx.remote.$mount(goRemote)
  ctx.effect(async () => await mounted)
  ctx.inject(['configForms', 'remote.opencodeGoModels', 'remote.opencodeGoAccounts', 'remote.opencodeGoUsage'], child => {
    if (!isDshGoIslandContext()) mountWeb(child, child.configForms.get<OpencodeGoSettings>(PROFILE_ENTRY_ID), mounted)
  })
}

function mountWeb(ctx: Context, settings: ConfigForm<OpencodeGoSettings>, mounted: Promise<unknown>): void {
  const remote = createGoRemotes(ctx, mounted, () => settings.getSnapshot().value)
  const { readers, probeConnection } = remote
  const controller = new OpencodeGoSectionController(settings, remote)
  ctx.effect(() => () => controller.dispose())

  ctx.effect(() => ctx.remote.$on('credentials/reference-updated', ref => {
    controller.accounts.refreshCredential(ref)
  }))

  let navigation: Context['pluginNavigation'] | undefined
  let layout: Context['layout'] | undefined
  ctx.inject(['layout'], child => {
    layout = child.layout
    child.effect(() => () => { layout = undefined })
  })
  const openPage = (tab: PageTab = 'overview', accountRef?: string): boolean => {
    if (!layout || !page.registered()) return false
    try { layout.selectPanel(PAGE_PANEL_ID) } catch { return false }
    setPageTab(tab, accountRef)
    return true
  }
  const t = ctx.locale.bind(NS) as OpencodeGoSectionInjected['t']
  const getLocale = () => ctx.locale.getLocale().active
  const hostScheme = hostSchemeOf(ctx)
  const face = () => ({ ...controller.inject(), hostScheme, t, getLocale, probeConnection })
  const page = registerSidebarPage(ctx, () => ({ ...face(), readers, openPage }), () => layout, settings)
  const { activeConversation, ConversationUsage } = createConversationUsage(remote.sessions, settings)
  const usageProps: Omit<UsagePillProps, 'directory'> = {
    ...readers, settings, getLocale, hostScheme,
    openUsagePage: accountRef => openPage('usage', accountRef),
    t: (key, params) => t(key as OpencodeGoKey, params),
  }
  const composerProps: Pick<ComposerUsageProps, 'describeCredentials' | 'openSettings'> = {
    describeCredentials: async refs => {
      const result = await remote.describeCredentials([...refs])
      if (!result.ok) throw result.error
      return result.value
    },
    openSettings: () => {
      if (!navigation) return false
      try {
        navigation.openBundle(BUNDLE_NAME)
        return true
      } catch {
        return false
      }
    },
  }

  const pageOpen = {
    subscribe: page.subscribe,
    isAvailable: page.registered,
    open: () => { openPage() },
  }

  // slots.inject owns normal teardown, including a declaration that disappears and returns.
  // A late native island withdraws every Web contribution together.
  const slots = new Set([
    page.dispose,
    ctx.slots.inject('plugins.bundle.config', () => ctx.slots.register({
      name: 'plugins.bundle.config', key: BUNDLE_NAME,
      inject: () => ({ ...face(), ...(page.registered() ? { openPage } : {}), pageOpen }),
    }, OpencodeGoSection)),
  ])
  ctx.inject(['pluginNavigation'], child => {
    if (isDshGoIslandContext()) return
    navigation = child.pluginNavigation
    const dispose = child.slots.inject('settings.models.footer', () => child.slots.register({
      name: 'settings.models.footer', id: 'dsh-opencode-go-settings-link', order: 110,
      inject: () => ({ t, open: () => child.pluginNavigation.openBundle(BUNDLE_NAME) }),
    }, OpenCodeGoLink))
    slots.add(dispose)
    child.effect(() => () => { slots.delete(dispose); navigation = undefined })
  })
  ctx.inject(['remote.opencodeGoSessionUsage'], child => {
    if (isDshGoIslandContext()) return
    const watchSessionUsage = createUsageWatcher(child, mounted)
    const readSessionUsage = async (sessionId: string) => {
      const result = await child.remote.opencodeGoSessionUsage.read(sessionId)
      if (!result.ok) throw result.error
      return result.value
    }
    const dispose = child.slots.inject('conversation.composer.dock', () => child.slots.register({
      name: 'conversation.composer.dock', id: 'opencode-go-composer-usage', order: 1000,
      inject: sessionId => ({ ...usageProps, ...composerProps, activeConversation, sessionId: String(sessionId), readSessionUsage, watchSessionUsage }),
    }, ComposerUsage))
    slots.add(dispose)
    child.effect(() => () => { slots.delete(dispose) })
  })
  ctx.inject(['modelDirectories'], child => {
    if (isDshGoIslandContext()) return
    const dispose = child.slots.inject('conversation.input.right', () => child.slots.register({
      name: 'conversation.input.right', id: 'opencode-go-account', order: 1000,
      inject: sessionId => ({
        ...usageProps, sessionId: String(sessionId), directory: child.modelDirectories.directoryFor(sessionId as SessionId).store,
      }),
    }, ConversationUsage))
    slots.add(dispose)
    child.effect(() => () => { slots.delete(dispose) })
  })
  ctx.effect(() => watchDshGoIsland(() => {
    for (const dispose of slots) dispose()
    slots.clear()
  }))
}

function registerSidebarPage(
  ctx: Context,
  inject: () => PageInjected,
  getLayout: () => Context['layout'] | undefined,
  settings: ConfigForm<OpencodeGoSettings>,
) {
  const t = ctx.locale.bind(NS)
  let leave: (() => void) | undefined
  const listeners = new Set<() => void>()
  const notify = () => {
    for (const listener of listeners) listener()
  }
  const dispose = ctx.slots.inject('sidebar.panellist', () => {
    const sync = () => {
      if (settings.getSnapshot().value?.sidebarEntry !== true) {
        leave?.()
        return
      }
      if (leave) return
      const main = ctx.slots.register({ name: 'main', key: PAGE_PANEL_ID, locale: NS, inject }, GoPage)
      const row = ctx.slots.register({
        name: 'sidebar.panellist', id: PAGE_PANEL_ID, order: PAGE_SIDEBAR_ORDER,
        label: () => t('navLabel'), locale: NS,
      }, GoRowIcon)
      leave = () => {
        leave = undefined
        try {
          const layout = getLayout()
          if (layout?.panelInfo.getSnapshot().activePanelId === PAGE_PANEL_ID) layout.selectPanel(null)
        } catch {}
        row()
        main()
        notify()
      }
      notify()
    }
    sync()
    const stop = settings.subscribe(sync)
    return () => { stop(); leave?.() }
  })
  return {
    registered: () => leave !== undefined,
    subscribe: (listener: () => void) => {
      listeners.add(listener)
      return () => { listeners.delete(listener) }
    },
    dispose,
  }
}
