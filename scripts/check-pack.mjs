import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { devNull, tmpdir } from 'node:os'
import { basename, dirname, isAbsolute, join, posix } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { parse } from 'yaml'

const root = fileURLToPath(new URL('../', import.meta.url))
const json = file => JSON.parse(readFileSync(file, 'utf8'))
const pkg = json(join(root, 'package.json'))
const scratch = mkdtempSync(join(tmpdir(), 'go-dist-'))
const candidate = join(scratch, 'candidate')
const manager = process.env.npm_execpath
assert.ok(manager && basename(manager).startsWith('pnpm'), 'Run pnpm check:dist')
// Git must never inherit another repository's index, hooks or injected config.
const env = Object.fromEntries(Object.entries(process.env).filter(([key]) => !/^GIT_/i.test(key)))
Object.assign(env, {
  GIT_CONFIG_NOSYSTEM: '1', GIT_CONFIG_GLOBAL: devNull, GIT_TERMINAL_PROMPT: '0',
  GIT_ALLOW_PROTOCOL: 'file', GIT_CONFIG_COUNT: '2',
  GIT_CONFIG_KEY_0: 'core.hooksPath', GIT_CONFIG_VALUE_0: join(scratch, 'no-hooks'),
  GIT_CONFIG_KEY_1: 'core.autocrlf', GIT_CONFIG_VALUE_1: 'false',
  DSH_HOME: join(scratch, 'dsh-home'),
})
const run = (cwd, command, args) => execFileSync(command, args, { cwd, stdio: 'inherit', env })
const pnpm = (cwd, ...args) => /\.[cm]?js$/i.test(manager)
  ? run(cwd, process.execPath, [manager, ...args]) : run(cwd, manager, args)

function files(dir) {
  return readdirSync(dir, { withFileTypes: true }).filter(entry => entry.name !== '.DS_Store').flatMap(entry => {
    assert.ok(entry.isFile() || entry.isDirectory(), 'Unexpected symlink: ' + entry.name)
    return entry.isDirectory() ? files(join(dir, entry.name)).map(file => entry.name + '/' + file) : [entry.name]
  }).sort()
}

function compareTrees(a, b) {
  const expected = files(a)
  assert.deepEqual(files(b), expected, 'Generated files differ, run pnpm build:runtime')
  for (const file of expected) {
    assert.ok(readFileSync(join(a, file)).equals(readFileSync(join(b, file))), 'Stale ' + file + ', run pnpm build:runtime')
  }
}

function verifyPacked(dir) {
  const packed = json(join(dir, 'package.json'))
  const paths = files(dir)
  const expected = new Set(['LICENSE', 'README.md', 'package.json'])
  for (const file of pkg.files) {
    const source = join(root, file)
    if (statSync(source).isDirectory()) for (const child of files(source)) expected.add(file + '/' + child)
    else expected.add(file)
  }
  assert.deepEqual(paths, [...expected].sort(), 'Packed content differs from files list')
  assert.equal(packed.name, 'dsh-opencode-go')
  assert.equal(packed.version, pkg.version)
  assert.equal(packed.main, packed.exports['.'].default)
  assert.equal(packed.types, packed.exports['.'].types)
  assert.equal(packed.dsh.client.platform, 'web')
  const entries = [packed.icon, packed.dsh.bundle.patch, packed.main, packed.types,
    ...Object.values(packed.exports).flatMap(value => typeof value === 'string' ? [value] : Object.values(value))]
  for (const path of entries) assert.ok(paths.includes(posix.normalize(path)), 'Missing package entry ' + path)
  assert.deepEqual(parse(readFileSync(join(dir, packed.dsh.bundle.patch), 'utf8')),
    [{ insert: [{ id: 'opencode-go', name: packed.name }] }])
  for (const file of paths) {
    if (file.endsWith('.js')) {
      const map = json(join(dir, file + '.map'))
      assert.ok(readFileSync(join(dir, file), 'utf8').includes('sourceMappingURL=' + basename(file) + '.map'), file)
      assert.ok(map.sources.length && map.sources.every((source, i) =>
        !isAbsolute(source) && typeof map.sourcesContent[i] === 'string'), 'Broken source map ' + file)
    }
    if (!file.endsWith('.md')) continue
    for (const match of readFileSync(join(dir, file), 'utf8').matchAll(/\]\(([^)]+)\)/g)) {
      const target = match[1].split('#')[0]
      if (!target || /^[a-z]+:/i.test(target)) continue
      assert.ok(paths.includes(posix.join(posix.dirname(file), decodeURIComponent(target))), 'Broken link in ' + file + ': ' + target)
    }
  }
}

function verifyInstall(label, source) {
  const consumer = join(scratch, label)
  mkdirSync(consumer)
  const host = [...Object.keys(pkg.peerDependencies), '@deepseek-ai/cordis-plugin-loader']
  writeFileSync(join(consumer, 'package.json'), JSON.stringify({
    name: 'go-consumer', private: true, packageManager: pkg.packageManager,
    dependencies: {
      ...Object.fromEntries(host.map(name => [name, pkg.devDependencies[name]])),
      // DSH 0.4.0-rc.1 supplies these to client-store via the browser shell.
      // Its npm package lists them as dev-only, so the isolated Node smoke needs them here.
      zustand: '4.5.7', immer: '10.2.0',
      [pkg.name]: source,
    },
  }))
  pnpm(consumer, 'install', '--prod', '--no-frozen-lockfile', '--prefer-offline', '--config.strict-dep-builds=true')
  const plugin = join(consumer, 'node_modules', pkg.name)
  const manifest = json(join(plugin, 'package.json'))
  for (const key of ['name', 'version', 'exports', 'dsh', 'engines', 'repository']) assert.deepEqual(manifest[key], pkg[key], key)
  assert.ok(!existsSync(join(plugin, 'node_modules', 'tsdown')), 'The consumer installed build dependencies')
  assert.ok(readFileSync(join(root, pkg.dsh.bundle.patch)).equals(readFileSync(join(plugin, pkg.dsh.bundle.patch))), 'Unexpected patch')
  compareTrees(join(root, 'lib'), join(plugin, 'lib'))
  run(consumer, process.execPath, ['--expose-internals', join(root, 'scripts/installed-smoke.mjs'), consumer])
  run(consumer, process.execPath, [join(root, 'scripts/client-smoke.mjs'), consumer])
  run(consumer, process.execPath, [join(root, 'scripts/check-worker.mjs'), consumer])
}

try {
  for (const hook of ['build', 'prepare', 'prepack', 'preinstall', 'install', 'postinstall', 'prepublish']) {
    assert.ok(!(hook in pkg.scripts), 'Installation must not build: ' + hook)
  }
  assert.match(pkg.dependencies['@opencode/ai'], /^\d+\.\d+\.\d+-dev-\d+$/)
  assert.ok(!Object.keys({ ...pkg.dependencies, ...pkg.optionalDependencies })
    .some(name => /^(?:openai|@anthropic-ai\/sdk|@google\/genai|opencode-go-pi-ai|@earendil-works\/pi-ai|bun|@oven\/bun-)/.test(name)))
  mkdirSync(candidate)
  for (const item of new Set([
    'src', 'scripts', 'tests', '.gitignore', 'package.json', 'pnpm-lock.yaml', 'README.md', 'LICENSE',
    'tsconfig.json', 'tsconfig.host.json', 'tsconfig.client.json', 'tsconfig.base.json', 'vitest.config.ts',
    ...pkg.files.filter(name => name !== 'lib'),
  ])) {
    cpSync(join(root, item), join(candidate, item), { recursive: true, filter: path => basename(path) !== '.DS_Store' })
  }
  pnpm(candidate, 'install', '--frozen-lockfile', '--offline', '--ignore-scripts')
  pnpm(candidate, 'build:runtime')
  compareTrees(join(candidate, 'lib'), join(root, 'lib'))
  pnpm(candidate, 'check:types')
  pnpm(candidate, 'pack', '--pack-destination', scratch)
  const archive = join(scratch, pkg.name + '-' + pkg.version + '.tgz')
  run(scratch, 'tar', ['-xzf', archive])
  verifyPacked(join(scratch, 'package'))
  verifyInstall('tarball', 'file:' + archive)

  // A disposable, local-only fixture tests Git acquisition without changing the working repository.
  const git = (...args) => run(candidate, 'git', args)
  git('init', '--quiet', '--template=')
  git('add', '--', ...readdirSync(candidate).filter(file => !['.git', 'node_modules'].includes(file)))
  git('-c', 'user.name=Fixture', '-c', 'user.email=fixture@example.invalid', '-c', 'commit.gpgSign=false', 'commit', '--quiet', '-m', 'fixture')
  verifyInstall('git', 'git+' + pathToFileURL(candidate).href)
  console.log('PASS: rebuilt distribution, package links, tarball and Git installs, host, browser and worker')
} finally {
  rmSync(scratch, { recursive: true, force: true, maxRetries: 3 })
}
