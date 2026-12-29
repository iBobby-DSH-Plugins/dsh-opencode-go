import assert from 'node:assert/strict'
import { readFileSync, realpathSync } from 'node:fs'
import { createRequire } from 'node:module'
import { resolve, sep } from 'node:path'
import { runInNewContext } from 'node:vm'

const consumer = process.argv[2]
if (consumer === undefined || consumer.trim() === '') {
  console.error('Usage: node scripts/client-smoke.mjs <consumer>')
  process.exit(2)
}

const require = createRequire(resolve(consumer, 'package.json'))
const storeRequire = createRequire(require.resolve('@deepseek-ai/dsh-client-store'))
for (const module of ['zustand/vanilla', 'zustand/middleware', 'immer']) {
  assert.ok(realpathSync(storeRequire.resolve(module)).startsWith(realpathSync(consumer) + sep),
    'Client store dependency must resolve inside the consumer: ' + module)
}
const { Context, Service } = require('@deepseek-ai/cordis')
const { version } = require('@deepseek-ai/dsh-llm/package.json')
const key = name => 'remote' + (version.startsWith('0.4.') ? ':' : '.') + name

// Load the shipped browser entry. No React components are rendered in this registration check.
let registration
const window = { __ModuleLoader__: { load: entry => { registration = entry } } }
runInNewContext(readFileSync(require.resolve('dsh-opencode-go/client'), 'utf8'), {
  window, console, setTimeout, clearTimeout, setInterval, clearInterval, navigator, URL, AbortController, TextEncoder, TextDecoder,
})
assert.equal(registration?.id, 'dsh-opencode-go')
const client = registration.factory(id => {
  if (id === '@deepseek-ai/dsh-client-ui-primitives/client') return {}
  assert.ok(['react', 'react/jsx-runtime', 'react-dom', '@deepseek-ai/dsh-client-store'].includes(id), 'Unexpected client external: ' + id)
  return require(id)
})

let mounted = false
class FakeRemote extends Service {
  constructor(ctx) { super(ctx, 'remote', true) }
  async $mount() { mounted = true; return () => {} }
  $on() { return () => {} }
}

const ctx = new Context()
const slots = new Set()
const registrations = new Map()
const noop = () => {}
const form = { getSnapshot: () => ({ status: 'loading' }), subscribe: () => noop }
let sessionUsageReadId
try {
  ctx.plugin(FakeRemote)
  ctx.provide('slots', {
    inject(name, callback) {
      slots.add(name)
      const dispose = callback()
      return () => {
        slots.delete(name)
        if (typeof dispose === 'function') dispose()
      }
    },
    register(options) {
      registrations.set(options.name, options)
      return () => { registrations.delete(options.name) }
    },
  })
  ctx.provide('theme', { getTheme: () => ({ preference: 'system', active: { id: 'default', colorScheme: 'light' } }) })
  ctx.provide('locale', { bind: () => id => id, getLocale: () => ({ active: 'en' }), register: () => noop })
  ctx.provide(key('credentials'), { describe: async () => ({ ok: true, value: {} }) })
  await ctx.plugin(client)
  assert.ok(mounted, 'client must mount the remote contribution')

  ctx.provide('configForms', { get: () => form })
  ctx.provide('modelDirectories', { directoryFor: () => ({ store: { getSnapshot: () => ({}), subscribe: () => noop } }) })
  ctx.provide(key('opencodeGoModels'), { read: async () => ({ ok: true, value: { models: [], stale: false } }) })
  ctx.provide(key('opencodeGoAccounts'), {
    execute: async () => ({ ok: true, value: 'applied' }),
    readPool: async () => ({ ok: true, value: { accounts: [], eligibleRefs: [], configuredCount: 0, ready: false } }),
  })
  ctx.provide(key('opencodeGoUsage'), { read: async () => ({ ok: false }), readAccount: async () => ({ ok: false }) })
  ctx.provide(key('opencodeGoAnalytics'), { read: async () => ({ ok: false }) })
  ctx.provide(key('opencodeGoSessionUsage'), {
    read: async sessionId => {
      sessionUsageReadId = sessionId
      return { ok: true, value: { sessionId } }
    },
  })
  await new Promise(resolve => setImmediate(resolve))

  for (const name of [
    'plugins.bundle.config',
    'conversation.composer.dock',
    'conversation.input.right',
  ]) {
    assert.ok(slots.has(name), 'missing slot injection on DSH ' + version + ': ' + name)
  }

  assert.equal(registrations.get('plugins.bundle.config')?.key, 'dsh-opencode-go')
  assert.ok(!Array.from(slots).some(name => name.startsWith('settings.')))
  assert.ok(!slots.has('sidebar.footer.action') && !slots.has('shell.overlay'))
  assert.equal(registrations.get('conversation.input.right').id, 'opencode-go-account')
  let opened
  ctx.provide('pluginNavigation', { openBundle: name => { opened = name } })
  await new Promise(resolve => setImmediate(resolve))
  assert.equal(registrations.get('settings.models.footer')?.id, 'dsh-opencode-go-settings-link')
  registrations.get('settings.models.footer').inject().open()
  assert.equal(opened, 'dsh-opencode-go')
  opened = undefined
  assert.equal(registrations.get('conversation.composer.dock').inject('smoke-session').openSettings(), true)
  assert.equal(opened, 'dsh-opencode-go')

  // Exercise associated service lookup through Cordis (remote.x on 0.3, remote:x on 0.4).
  const dock = registrations.get('conversation.composer.dock')
  assert.ok(dock, 'missing conversation.composer.dock registration on DSH ' + version)
  const dockProps = dock.inject('smoke-session')
  const usage = await dockProps.readSessionUsage('smoke-session')
  assert.equal(sessionUsageReadId, 'smoke-session')
  assert.deepEqual(usage, { sessionId: 'smoke-session' })
  console.log('PASS: client service injection and associated remote lookup on DSH ' + version)
} finally {
  await ctx.fiber.dispose()
}
