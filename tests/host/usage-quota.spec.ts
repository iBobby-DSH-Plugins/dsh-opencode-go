import { expect, it, vi } from 'vitest'
import { goQuotaSource } from '../../src/host/usage-quota.ts'
import { Config } from '../../src/host/config.ts'
import { readConfig } from '../../src/host/config.ts'

const sample = (percent: number) => ({ percent, status: 'ok' as const, resetsAt: '2030-01-01T00:00:00Z' })
const read = async () => ({ rolling: sample(5), weekly: sample(25), monthly: sample(62), source: 'private-key' })

it('reports only eligible accounts with stable anonymous labels and invalidates replaced credentials', async () => {
  const cfg = readConfig(Config({ accountMode: 'smart', accounts: [
    {id:'private-id',name:'private-name',apiKeyEnv:'PRIVATE_A'},
    {id:'second',name:'second-name',apiKeyEnv:'PRIVATE_B'},
    {id:'offline',name:'offline',apiKeyEnv:'PRIVATE_C',enabled:false},
  ] }))
  const reader = vi.fn(read).mockRejectedValueOnce(new Error('private-key (HTTP 403)'))
  const {source, credentialChanged} = goQuotaSource(() => cfg,reader)
  const initial = source.revision()
  const snapshot = await source.read({signal:new AbortController().signal})
  expect(reader).toHaveBeenCalledTimes(2)
  expect(snapshot.accounts[0]).toMatchObject({id:'go-1',status:'unauthorized',windows:[]})
  expect(snapshot.accounts[1]?.windows.map(row => row.usedPercent)).toEqual([5,25,62])
  expect(JSON.stringify(snapshot)).not.toMatch(/private|second-name|offline/i)
  credentialChanged('UNRELATED')
  expect(source.revision()).toBe(initial)
  credentialChanged('PRIVATE_B')
  expect(source.revision()).not.toBe(initial)
})

it('does not choose a fallback account when disabled, unselected or cancelled', async () => {
  const cfg = readConfig(Config({ accountMode: 'single', accounts: [{id:'a',name:'A',apiKeyEnv:'KEY_A'}] }))
  const reader = vi.fn(read)
  const { source } = goQuotaSource(() => cfg, reader)
  expect((await source.read({signal:new AbortController().signal})).accounts).toEqual([])
  await expect(source.read({signal:AbortSignal.abort()})).rejects.toThrow()
  expect(reader).not.toHaveBeenCalled()
})

it('reports an exhausted window until the rate limit clears', async () => {
  const cfg = readConfig(Config({ accountMode: 'smart', accounts: [{id:'a',name:'A',apiKeyEnv:'KEY_A'}] }))
  let limited = true
  const {source} = goQuotaSource(() => cfg, async () => ({
    ...await read(), monthly: {...sample(60), status: limited ? 'rate-limited' : 'ok'},
  }))
  const query = async () => (await source.read({ signal: new AbortController().signal })).accounts[0]?.windows[2]
  expect(await query()).toMatchObject({usedPercent:100, resetsAt:Date.parse(sample(60).resetsAt)})
  limited = false
  expect(await query()).toMatchObject({usedPercent:60})
})
