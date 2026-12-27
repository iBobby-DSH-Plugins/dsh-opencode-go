import { build } from 'tsdown'
import { transform } from 'lightningcss'
import { rolldown } from 'rolldown'
import { dts } from 'rolldown-plugin-dts'
import { readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, isAbsolute, join, relative, resolve, sep } from 'node:path'

const pkg = JSON.parse(await readFile('package.json', 'utf8'))
const hostExternals = ['@deepseek-ai/*', ...Object.keys(pkg.dependencies)]
const clientExternals = ['react', 'react/jsx-runtime', 'react-dom', '@deepseek-ai/cordis',
  '@deepseek-ai/dsh-client-store', '@deepseek-ai/dsh-client-ui-slots', '@deepseek-ai/dsh-client-ui-primitives/client']
const common = {
  clean: false,
  dts: false,
  outDir: 'lib',
  sourcemap: true,
  outExtensions: () => ({ js: '.js' }),
}
await rm('lib', { recursive: true, force: true })
await build({
  ...common,
  entry: { index: 'src/index.ts', 'image-worker': 'src/host/llm/image-worker.ts' },
  tsconfig: 'tsconfig.host.json',
  format: 'esm',
  platform: 'node',
  target: 'node24',
  deps: { neverBundle: [/^@deepseek-ai\//, ...Object.keys(pkg.dependencies)] },
  outputOptions: { keepNames: true, chunkFileNames: '[name]-[hash].js' },
})

// Use repository-relative paths for deterministic CSS class names and style ownership.
const styleIds = new Set()
const cssModules = {
  name: 'plugin-css-modules',
  async load(id) {
    if (!id.endsWith('.module.css.js')) return
    id = id.slice(0, -3)
    const path = relative(process.cwd(), id).split(sep).join('/')
    const result = transform({ filename: path, code: await readFile(id), cssModules: { pattern: '[hash]_[local]' }, minify: true })
    const classes = Object.fromEntries(Object.keys(result.exports).sort().map(key => {
      const { name, composes } = result.exports[key]
      const extra = composes.map(item => {
        if (item.type === 'dependency') throw new Error('External CSS composition is unsupported: ' + item.name)
        return item.name
      })
      return [key, [name, ...extra].join(' ')]
    }))
    const styleId = pkg.name + '/' + path
    styleIds.add(styleId)
    return {
      moduleType: 'js',
      code: `import { registerPluginStyle } from '/src/client/plugin-styles.ts'
registerPluginStyle(${JSON.stringify(styleId)}, ${JSON.stringify(result.code.toString())})
export default ${JSON.stringify(classes)}`,
    }
  },
  resolveId(source, importer) {
    if (importer && source.endsWith('.module.css')) return resolve(dirname(importer), source + '.js')
    if (source === '/src/client/plugin-styles.ts') return join(process.cwd(), 'src/client/plugin-styles.ts')
  },
}

await build({
  ...common,
  entry: { client: 'src/client/index.ts' },
  tsconfig: 'tsconfig.client.json',
  platform: 'browser',
  target: 'es2022',
  inputOptions: { platform: 'browser' },
  format: 'cjs',
  deps: { neverBundle: clientExternals, alwaysBundle: ['@deepseek-ai/dsh-timeout'], onlyBundle: ['@deepseek-ai/dsh-timeout'] },
  define: { 'process.env.NODE_ENV': '"production"' },
  plugins: [cssModules],
  outputOptions: {
    entryFileNames: 'client.js',
    banner: `window.__ModuleLoader__.load({ id: ${JSON.stringify(pkg.name)}, factory: (require) => {`,
    intro: 'var module = { exports: {} }; var exports = module.exports;',
    footer: 'return module.exports; } });',
  },
})
const bundle = await readFile('lib/client.js', 'utf8')
if (!styleIds.size) throw new Error('Missing CSS modules')
for (const id of styleIds) if (!bundle.includes(id)) throw new Error('Missing scoped CSS: ' + id)

// Both public type entries are consumed independently. Keep each self-contained.
for (const entry of ['index', 'client/index']) {
  const declarations = await rolldown({
    input: './src/' + entry + '.ts',
    external: id => !id.startsWith('.') && !isAbsolute(id),
    plugins: [dts({ generator: 'tsgo', dtsOnly: true, typecheck: true,
      tsconfig: entry === 'index' ? 'tsconfig.host.json' : 'tsconfig.client.json' })],
    onwarn(warning, warn) {
      if (warning.code === 'UNRESOLVED_IMPORT') throw new Error(warning.message)
      warn(warning)
    },
  })
  try {
    await declarations.write({ file: join('lib', 'types', entry + '.d.ts'), format: 'es', comments: false })
  } finally {
    await declarations.close()
  }
}
await writeFile('lib/build-info.json', JSON.stringify({
  version: pkg.version, clientExternals, hostExternals, sdkVersion: pkg.dependencies['@opencode/ai'],
}, null, 2) + '\n')
