import { execFileSync } from 'node:child_process'
import { realpathSync } from 'node:fs'
import { join } from 'node:path'

// Resolve the worker and its runtime dependencies from the isolated install.
const cwd = realpathSync(join(process.argv[2], 'node_modules/dsh-opencode-go'))
execFileSync(process.execPath, ['--input-type=module', '--eval', `
import assert from 'node:assert/strict'
import { Worker } from 'node:worker_threads'
import { once } from 'node:events'
import photon from '@silvia-odwyer/photon-node'
const worker = new Worker('./lib/image-worker.js', { execArgv: [] })
const source = new photon.PhotonImage(new Uint8Array(2048 * 32 * 4).fill(255), 2048, 32)
try {
  worker.postMessage({ width: 2048, height: 32, data: source.get_bytes(), mediaType: 'image/png' })
  const [image] = await once(worker, 'message')
  assert.equal(image.width, 2000)
  assert.equal(image.mediaType, 'image/png')
} finally { source.free(); await worker.terminate() }
import { AI, WebSocket } from '@opencode/ai'
import { model } from '@opencode/ai/providers/openai/responses'
assert.equal(typeof AI.make, 'function')
assert.equal(typeof WebSocket.pool, 'function')
assert.equal(typeof model, 'function')
`], { cwd, stdio: 'inherit' })
console.log('PASS: installed image worker, Photon and OpenCode AI SDK')
