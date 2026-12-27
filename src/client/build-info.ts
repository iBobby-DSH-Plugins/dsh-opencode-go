import { name, version, engines } from '../../package.json'

export const CLIENT_BUILD_INFO = {
  packageName: name,
  version,
  supportedHosts: engines.dsh.replaceAll(' || ', ' / '),
  build: 'tsdown + lightningcss',
} as const
