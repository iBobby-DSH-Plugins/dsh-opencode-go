export {}

// The plugin manager provides both the keyed form and navigation on Web.
declare module '@deepseek-ai/dsh-client-ui-slots' {
  interface SlotMap {
    'settings.models.footer': { kind: 'list'; scope: 'root' }
    'plugins.bundle.config': { kind: 'keyed'; scope: 'root' }
  }
}

declare module '@deepseek-ai/cordis' {
  interface Context {
    pluginNavigation: { openBundle(packageName: string): void }
  }
}
