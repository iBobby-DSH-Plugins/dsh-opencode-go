import { Context } from "@deepseek-ai/cordis";
import z from "@deepseek-ai/schemastery";
import { RetryPolicyConfig } from "@deepseek-ai/dsh-llm";
import { RemoteResult, RemoteStreamHandle } from "@deepseek-ai/dsh-typert-protocol";
import { Branded } from "@deepseek-ai/dsh-brand";
type GoAccount = {
  id: string;
  name: string;
  apiKeyEnv: string;
  enabled?: boolean;
};
type AccountMode = 'single' | 'smart';
interface AccountSettings {
  accountMode?: AccountMode;
  singleAccountId?: string;
  apiKeyEnv?: string;
  accounts?: readonly GoAccount[];
}
interface GoAccountSwitch {
  fromRef: string;
  toRef: string;
  reason: 'quota' | 'rate-limit' | 'credential';
  at: number;
}
type AccountCommand = {
  kind: 'set-account-mode';
  mode: AccountMode;
} | {
  kind: 'select-single-account';
  ref: string;
} | {
  kind: 'add';
  id: string;
  name: string;
  key: string;
} | {
  kind: 'set-account-enabled';
  ref: string;
  value: boolean;
} | {
  kind: 'remove';
  ref: string;
} | {
  kind: 'rename';
  ref: string;
  name: string;
} | {
  kind: 'replace-key';
  ref: string;
  key: string;
};
interface AccountLoad {
  inFlight: number;
  sessions: number;
  cooldown?: {
    until: number;
    reason: GoAccountSwitch['reason'];
  };
}
interface AccountPoolStatus {
  loads?: AccountLoad[];
  accounts: {
    ref: string;
    state: 'configured' | 'unavailable' | 'unknown';
    duplicateOf?: string;
  }[];
  eligibleRefs: string[];
  configuredCount: number;
  ready: boolean;
  coolingRefs?: string[];
}
declare module '@deepseek-ai/dsh-typert-protocol' {
  interface TypertRemoteNamespaceMap {
    opencodeGoAccounts: {
      execute(command: AccountCommand): Promise<RemoteResult<SettingsWriteResult>>;
      readPool(): Promise<RemoteResult<AccountPoolStatus>>;
      followSession(sessionId: string, signal?: AbortSignal): RemoteStreamHandle<GoSessionAccount, never>;
      selectSession(sessionId: string, ref: string): Promise<RemoteResult<GoSessionAccount>>;
    };
  }
}
interface GoSessionAccount {
  ref: string;
  paused?: true;
  notice?: GoAccountSwitch;
}
type SettingsWriteResult = 'applied' | 'rejected' | 'unknown';
interface GoModel {
  id: string;
  name?: string;
  contextWindow?: number;
  maxTokens?: number;
  deprecated?: boolean;
  releaseDate?: string;
  inputModalities?: readonly InputModality[];
  efforts?: readonly string[];
  price?: GoModelPrice;
  goMonthlyUsage?: number;
  pricingMultipliers?: readonly PriceMultiplier[];
  configurationMissing?: boolean;
}
interface GoModelPrice {
  input: number;
  output: number;
  cacheRead: number;
  cacheWrite: number;
  tiers?: readonly GoModelPriceTier[];
  multipliers?: boolean;
}
interface GoModelPriceTier {
  inputTokensAbove: number;
  input: number;
  output: number;
  cacheRead: number;
  cacheWrite: number;
}
declare const INPUT_MODALITIES: readonly ['text', 'image', 'audio', 'video', 'pdf'];
type InputModality = typeof INPUT_MODALITIES[number];
interface GoModelCatalog {
  readonly models: readonly GoModel[];
  readonly stale: boolean;
  readonly updatedAt?: number;
  readonly error?: string;
  readonly warning?: string;
}
interface ConnectionProbeInput {
  baseURL?: string;
  proxyURL?: string;
}
interface ProbeEndpointResult {
  readonly ok: boolean;
  readonly url?: string;
  readonly status?: number;
  readonly latencyMs: number;
  readonly modelCount?: number;
  readonly error?: string;
}
declare module '@deepseek-ai/dsh-typert-protocol' {
  interface TypertRemoteNamespaceMap {
    opencodeGoModels: {
      read(): Promise<RemoteResult<GoModelCatalog>>;
      probe(input: ConnectionProbeInput): Promise<RemoteResult<ProbeEndpointResult>>;
    };
  }
}
type Comparison<T> = {
  in?: T[];
  eq?: T;
  gt?: T;
  gte?: T;
  lt?: T;
  lte?: T;
};
interface PricingCondition {
  all?: PricingCondition[];
  any?: PricingCondition[];
  utc_days?: Comparison<string>;
  utc_hours?: Comparison<string>;
  date?: Comparison<string>;
}
interface PriceMultiplier {
  when: PricingCondition;
  factor: number;
}
interface UsageWindow {
  status: 'ok' | 'rate-limited';
  percent: number;
  resetsAt: string;
}
interface GoUsage {
  source?: string;
  lastSwitch?: GoAccountSwitch;
  rolling: UsageWindow;
  weekly: UsageWindow;
  monthly: UsageWindow;
}
declare module '@deepseek-ai/dsh-typert-protocol' {
  interface RemoteErrorDetailsMap {
    'opencode-go/usage-unavailable': {
      readonly retryable: boolean;
      readonly retainPrevious: boolean;
      readonly missingCredential?: true;
      readonly source?: string;
      readonly lastSwitch?: GoAccountSwitch;
    };
  }
  interface TypertRemoteNamespaceMap {
    opencodeGoUsage: {
      read(): Promise<RemoteResult<GoUsage>>;
      readAccount(ref: string): Promise<RemoteResult<GoUsage>>;
    };
  }
}
interface SessionUsageTotals {
  requests: number;
  inputTokens: number;
  outputTokens: number;
  cacheReadTokens: number;
  cacheWriteTokens: number;
  reasoningTokens: number;
  tokens: number;
}
interface SessionUsageModelRow extends SessionUsageTotals {
  provider: string;
  model: string;
  costMicroCents?: number;
  peakExtraMicroCents?: number;
}
interface SessionUsageTurnRow {
  turn: number;
  requests: number;
  tokens: number;
}
type SessionUsageGapKind = 'unpriced-model' | 'missing-usage' | 'external-subagent' | 'session-unavailable' | 'session-corrupt' | 'truncated';
interface SessionUsageGap {
  kind: SessionUsageGapKind;
  count: number;
  detail?: string;
}
interface SessionUsageBucket extends SessionUsageTotals {
  costMicroCents?: number;
  peakExtraMicroCents?: number;
  costComplete: boolean;
}
type SessionUsageBranchCategory = 'subagent' | 'team';
type SessionUsageBranchMode = 'one-shot' | 'continuable' | 'external' | 'unknown';
type SessionUsageBranchStatus = 'running' | 'inactive' | 'external' | 'missing';
type SessionUsageTaskStatus = 'pending' | 'in_progress' | 'completed';
interface SessionUsageBranchRow {
  sessionId: string;
  name?: string;
  label?: string;
  mode: SessionUsageBranchMode;
  category: SessionUsageBranchCategory;
  status: SessionUsageBranchStatus;
  taskStatus?: SessionUsageTaskStatus;
  taskTitle?: string;
  descendantCount: number;
  own: SessionUsageBucket;
  subtree: SessionUsageBucket;
  compaction: SessionUsageBucket;
}
interface SessionUsageReport {
  sessionId: string;
  generatedAt: number;
  startedAt?: number;
  requests: number;
  turns: number;
  totals: SessionUsageTotals;
  byModel: SessionUsageModelRow[];
  byTurn: SessionUsageTurnRow[];
  costMicroCents?: number;
  peakExtraMicroCents?: number;
  costComplete: boolean;
  main?: {
    assistant: SessionUsageBucket;
    compaction: SessionUsageBucket;
    total: SessionUsageBucket;
  };
  task?: {
    total: SessionUsageBucket;
    compaction: SessionUsageBucket;
    sessions: number;
    branchCount: number;
  };
  team?: {
    members: number;
    sessions: number;
    total: SessionUsageBucket;
  };
  subagents?: {
    branches: number;
    sessions: number;
    total: SessionUsageBucket;
  };
  branches?: SessionUsageBranchRow[];
  gaps?: SessionUsageGap[];
}
declare module '@deepseek-ai/dsh-typert-protocol' {
  interface TypertRemoteNamespaceMap {
    opencodeGoSessionUsage: {
      read(sessionId: string): Promise<RemoteResult<SessionUsageReport>>;
      changes(sessionId: string, signal?: AbortSignal): RemoteStreamHandle<string, never>;
    };
  }
}
declare const ANALYTICS_RANGES: readonly ['today', '7d', '30d', '90d'];
type AnalyticsRange = typeof ANALYTICS_RANGES[number];
interface AnalyticsQuery {
  accountRef: string;
  range: AnalyticsRange;
  refresh?: boolean;
  includeDays?: boolean;
}
declare const ANALYTICS_TOTAL_FIELDS: readonly ['requests', 'inputTokens', 'outputTokens', 'cacheReadTokens', 'cacheWrite5mTokens', 'cacheWrite1hTokens', 'cacheWriteTokens', 'tokens', 'costMicroCents'];
type AnalyticsTotals = Record<typeof ANALYTICS_TOTAL_FIELDS[number], string>;
interface AnalyticsModelRow extends AnalyticsTotals {
  provider: string;
  model: string;
}
interface AnalyticsDayRow extends AnalyticsTotals {
  day: string;
}
interface AnalyticsReport {
  accountRef: string;
  source: string;
  generatedAt: number;
  period: AnalyticsRange;
  range: {
    from: number;
    to: number;
  };
  timeZone: 'UTC';
  totals: AnalyticsTotals;
  byModel: AnalyticsModelRow[];
  byDay?: AnalyticsDayRow[];
}
type AnalyticsFailureReason = 'invalid-query' | 'unknown-account' | 'missing-credential' | 'credential-unavailable' | 'unsupported-gateway' | 'invalid-proxy' | 'permission-denied' | 'upstream' | 'network' | 'timeout' | 'invalid-response';
declare module '@deepseek-ai/dsh-typert-protocol' {
  interface RemoteErrorDetailsMap {
    'opencode-go/analytics-unavailable': {
      readonly reason: AnalyticsFailureReason;
      readonly retryable: boolean;
      readonly retainPrevious?: boolean;
      readonly source?: string;
    };
  }
  interface TypertRemoteNamespaceMap {
    opencodeGoAnalytics: {
      read(query: AnalyticsQuery, signal?: AbortSignal): Promise<RemoteResult<AnalyticsReport>>;
    };
  }
}
export declare const PROVIDER_ID = "dsh-opencode-go";
export declare const DISPLAY_NAME = "DSH OpenCode Go";
export declare const DEFAULT_BASE_URL = "https://opencode.ai/inference/go/v1";
export declare function assertProxyURL(raw: string | undefined): string;
declare const USAGE_DISPLAY_MODES: readonly ['auto', 'always', 'off'];
type UsageDisplayMode = typeof USAGE_DISPLAY_MODES[number];
declare const USAGE_PILL_STYLES: readonly ['badge', 'concentric', 'fill', 'bars', 'rings'];
type UsagePillStyle = typeof USAGE_PILL_STYLES[number];
declare const USAGE_PANEL_STYLES: readonly ['precision', 'tonal', 'segmented'];
type UsagePanelStyle = typeof USAGE_PANEL_STYLES[number];
declare const USAGE_PILL_MONTHLY_BORDER_MODES: readonly ['off', 'always', 'alert'];
type UsagePillMonthlyBorderMode = typeof USAGE_PILL_MONTHLY_BORDER_MODES[number];
declare const SIDEBAR_QUOTA_STYLES: readonly ['segmented', 'gauge', 'compact'];
type SidebarQuotaStyle = typeof SIDEBAR_QUOTA_STYLES[number];
declare const OPENCODE_GO_THEMES: readonly ['native', 'classic'];
type OpencodeGoTheme = typeof OPENCODE_GO_THEMES[number];
interface OpencodeGoConfig extends AccountSettings {
  enabled: boolean;
  transport: 'http' | 'websocket';
  sidebarEntry: boolean;
  usageDisplay: UsageDisplayMode;
  showSidebarQuota: boolean;
  showComposerQuota: boolean;
  showComposerUsage: boolean;
  sidebarQuotaStyle: SidebarQuotaStyle;
  showModelMultiplier: boolean;
  usagePillStyle: UsagePillStyle;
  usagePanelStyle: UsagePanelStyle;
  usagePillBorder: boolean;
  usagePillMonthlyBorder: UsagePillMonthlyBorderMode;
  appearanceTheme: OpencodeGoTheme;
  autoEnableNewModels?: boolean;
  knownModelIds?: string[];
  deferredModelIds?: string[];
  modelVisibility?: Record<string, boolean>;
  modelDefaultEffort?: Record<string, string>;
  /** Per-model effective context window overrides. Missing entries inherit the catalog value. */
  modelContextWindows?: Record<string, number>;
  apiKeyEnv: string;
  accounts: GoAccount[];
  baseURL: string;
  proxyURL: string;
  refreshMinutes: number;
  streamIdleTimeoutMs: number;
  requestPreparationTimeoutMs?: number;
  requestTimeoutMs?: number;
  retryPolicy?: RetryPolicyConfig;
}
export declare const PlainConfig: z<Partial<OpencodeGoConfig>, OpencodeGoConfig>;
type LiveConfig = { [K in keyof OpencodeGoConfig]-?: {
  get(): OpencodeGoConfig[K];
}; };
export declare const Config: z<Partial<OpencodeGoConfig>, LiveConfig>;
export declare function assertBaseURL(raw: string): string;
declare module '@deepseek-ai/cordis' {
  interface Events {
    'api-session/removed'(sessionId: Branded<'SessionId'>): void;
    'loader/volatile-update'(paths: readonly (readonly string[])[]): void;
    'llm/models-updated'(provider: string): void;
  }
}
export declare const name = "llm-opencode-go";
export declare const inject: string[];
export declare const NS = "llm-opencode-go";
export declare function apply(ctx: Context, raw?: OpencodeGoConfig | LiveConfig): void;
export type { OpencodeGoConfig };