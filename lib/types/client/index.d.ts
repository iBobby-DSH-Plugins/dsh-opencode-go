import { Context } from "@deepseek-ai/cordis";
import { ObservableSnapshot, SnapshotStore } from "@deepseek-ai/dsh-client-store";
import { RetryPolicyConfig } from "@deepseek-ai/dsh-llm";
import { RemoteResult, RemoteStreamHandle } from "@deepseek-ai/dsh-typert-protocol";
import { InjectFace } from "@deepseek-ai/dsh-client-ui-slots";
import { MainPanelId } from "@deepseek-ai/dsh-client-ui-layout/client";
declare const en: {
  poolTitle: string;
  accountMode: string;
  modeSingle: string;
  modeSmart: string;
  enableSmartRouting: string;
  singleCurrent: string;
  singleChoose: string;
  singleSelect: string;
  singleHint: string;
  singleMissing: string;
  singleRemove: string;
  singleSwitch: string;
  singleSwitchHint: string;
  singleExhausted: string;
  poolHint: string;
  poolAvailability: string;
  poolLoad: string;
  poolRecent: string;
  poolOff: string;
  poolEnable: string;
  poolIdle: string;
  poolBusy: string;
  poolDuplicate: string;
  poolCooling: string;
  poolQuota: string;
  poolCredential: string;
  poolPaused: string;
  poolPreview: string;
  poolUsed: string;
  poolUsedShort: string;
  poolAverageHint: string;
  poolRemoveHint: string;
  accountsTitle: string;
  accountsRefresh: string;
  accountsBlocked: string;
  accountsEmpty: string;
  accountsWriteFailed: string;
  accountsReadFailed: string;
  accountsRemoveKeyFailed: string;
  accountsStatusUnknown: string;
  accountDefault: string;
  accountAdd: string;
  accountRename: string;
  accountReplaceKey: string;
  accountRemove: string;
  accountKeyShow: string;
  accountKeyHide: string;
  accountName: string;
  accountKeyHint: string;
  accountConfirm: string;
  accountRemoveConfirm: string;
  accountCancel: string;
  accountSwitchAction: string;
  accountSwitchTitle: string;
  accountSwitchBack: string;
  accountSwitchHint: string;
  accountSwitchFailed: string;
  sidebarChooseAccount: string;
  sidebarSearchAccounts: string;
  sidebarNoMatchingAccounts: string;
  sidebarReturnToMain: string;
  accountSessionMain: string;
  sidebarAnalytics: string;
  sidebarQuotaSetupHint: string;
  sidebarQuotaConfigure: string;
  sidebarQuotaOpeningSettings: string;
  sidebarCredentialChecking: string;
  sidebarCredentialFailed: string;
  sidebarCredentialRetry: string;
  sidebarQuotaFloat: string;
  sidebarQuotaDock: string;
  sidebarQuotaCollapse: string;
  sidebarQuotaExpand: string;
  sidebarQuotaDragHandle: string;
  sidebarQuotaResizeHandle: string;
  settingsNavigationUnavailable: string;
  accountFallbackQuota: string;
  accountFallbackRateLimit: string;
  accountFallbackCredential: string;
  accountsSummaryEmpty: string;
  accountsDetails: string;
  accountsDetailsHide: string;
  usageResetMinutes: string;
  usageResetHours: string;
  usageResetDays: string;
  usageResetDue: string;
  usageResetUnknown: string;
  usageResetCompactMinutes: string;
  usageResetCompactHours: string;
  usageResetCompactDays: string;
  usageResetCompactDue: string;
  usageResetCompactUnknown: string;
  usageResetCompactPhrase: string;
  usageTitle: string;
  usageRollingShort: string;
  usageWeekShort: string;
  usageMonthShort: string;
  usage_rolling: string;
  usage_weekly: string;
  usage_monthly: string;
  usageResets: string;
  usageLimited: string;
  usageLoading: string;
  usageUnavailable: string;
  usageStaleShort: string;
  usageFallbackShort: string;
  usageStaleHint: string;
  usageRefreshFailed: string;
  usageLastUpdated: string;
  usageRetry: string;
  usageRefresh: string;
  usageRefreshing: string;
  analyticsOpen: string;
  analyticsTitle: string;
  analyticsSubtitle: string;
  analyticsClose: string;
  analyticsRange: string;
  analyticsRangeToday: string;
  analyticsRange7d: string;
  analyticsRange30d: string;
  analyticsRange90d: string;
  analyticsAccount: string;
  analyticsAccountShort: string;
  analyticsRangeSummary_today: string;
  analyticsRangeSummary_7d: string;
  analyticsRangeSummary_30d: string;
  analyticsRangeSummary_90d: string;
  analyticsActiveDaysRatio: string;
  analyticsActiveToday: string;
  analyticsNoActivityToday: string;
  analyticsNoAccounts: string;
  analyticsRefresh: string;
  analyticsRetry: string;
  analyticsLoading: string;
  analyticsEmpty: string;
  analyticsFailed: string;
  analyticsRefreshed: string;
  analyticsRefreshing: string;
  analyticsStale: string;
  analyticsRequests: string;
  analyticsTokens: string;
  analyticsTotalTokens: string;
  analyticsNonCache: string;
  analyticsSpend: string;
  analyticsCacheHit: string;
  analyticsInput: string;
  analyticsOutput: string;
  analyticsCacheRead: string;
  analyticsCacheWrite: string;
  analyticsDailyAverage: string;
  analyticsModelOne: string;
  analyticsModels: string;
  analyticsByDay: string;
  analyticsPeak: string;
  analyticsExcludeCacheRead: string;
  analyticsExcludeCacheReadHint: string;
  analyticsShowAllSeries: string;
  analyticsPinned: string;
  analyticsClearPin: string;
  analyticsTokenMix: string;
  analyticsTokensMode: string;
  analyticsRequestsMode: string;
  analyticsSpendMode: string;
  analyticsLegendHint: string;
  analyticsChartHelp: string;
  analyticsByModel: string;
  analyticsClickRowHint: string;
  analyticsAllFields: string;
  analyticsCompactFields: string;
  analyticsModelShare: string;
  analyticsAvgPerReq: string;
  analyticsDetails: string;
  analyticsModel: string;
  analyticsPermission: string;
  analyticsCredentials: string;
  analyticsUnsupported: string;
  analyticsInvalid: string;
  analyticsQuota: string;
  analyticsQuotaIdle: string;
  analyticsQuotaFailed: string;
  analyticsAmountHint: string;
  analyticsLagHint: string;
  analyticsKicker: string;
  nav: string;
  modelsEntryOpen: string;
  modelsEntryHint: string;
  modelsEntryUnavailable: string;
  titleLabel: string;
  starProject: string;
  starProjectTitle: string;
  enabledLabel: string;
  enabledHint: string;
  enabledOff: string;
  enabledFailed: string;
  keyLabel: string;
  keyConfigured: string;
  keyMissing: string;
  modelsLabel: string;
  modelsGoTab: string;
  modelsCatalogSubtitle: string;
  modelPreferences: string;
  modelPreferencesShort: string;
  transportLabel: string;
  transportHint: string;
  websocketLabel: string;
  modelsGoSource: string;
  autoEnableNewModels: string;
  modelDefaultEffortLabel: string;
  modelDefaultEffortProvider: string;
  modelDefaultEffortHint: string;
  modelDefaultEffortBadgeTitle: string;
  modelDefaultEffortFailed: string;
  autoEnableNewModelsHint: string;
  modelsRefresh: string;
  modelsBatchMenu: string;
  modelsBatchMenuLabel: string;
  modelsEnableAll: string;
  modelsDisableAll: string;
  modelsLoading: string;
  modelsFailed: string;
  modelsStale: string;
  modelsSourceFailed: string;
  modelsSourceCurrent: string;
  modelsSourceNeverFetched: string;
  modelsSourceUpdated: string;
  modelsRefreshing: string;
  modelsRefreshingShort: string;
  modelsEmpty: string;
  modelsBatchEnabled: string;
  modelsBatchDisabled: string;
  modelsBatchUndo: string;
  modelsBatchDismiss: string;
  modelsBudgetFootHint: string;
  limitsFilterLabel: string;
  limitsFilterPlaceholder: string;
  limitsContext: string;
  limitsOutput: string;
  capacityMissing: string;
  modalityLabel: string;
  modalityText: string;
  modalityImage: string;
  modalityAudio: string;
  modalityVideo: string;
  modalityPdf: string;
  modalityUnknown: string;
  modalityUpstreamHint: string;
  priceLabel: string;
  priceInput: string;
  priceOutput: string;
  priceCacheRead: string;
  priceCacheWrite: string;
  priceTier: string;
  priceFree: string;
  priceMultiplier: string;
  priceUnpublished: string;
  modelMultiplierFreeBadge: string;
  modelMultiplierFreeTitle: string;
  modelMultiplierTooltip: string;
  modelMultiplierBasisNote: string;
  modelMultiplierPeakActiveNote: string;
  modelMultiplierPeakScheduleNote: string;
  modelMultiplierDateChangeNote: string;
  modelMultiplierTierNote: string;
  visibilityHint: string;
  modelVisibleLabel: string;
  configurationMissing: string;
  configurationMissingHint: string;
  pickerFailed: string;
  deprecatedBadge: string;
  deprecatedHint: string;
  newHint: string;
  newBadge: string;
  releaseSource: string;
  modelDetails: string;
  filterLabel: string;
  filterAll: string;
  filterEnabled: string;
  filterDisabled: string;
  filterNew: string;
  filterDeprecated: string;
  filterCustomized: string;
  filterCustomizedHint: string;
  modelsFilterSortBtn: string;
  modelsFilterSortLabel: string;
  modelsMoreFiltersHeading: string;
  modelsResetFilterSort: string;
  modelSortLabel: string;
  modelSortDefault: string;
  modelSortMultiplier: string;
  modelSortContext: string;
  modelSortRelease: string;
  modelSortShort_multiplier: string;
  modelSortShort_context: string;
  modelSortShort_release: string;
  limitsNoMatches: string;
  limitsNoFilterMatches: string;
  modelBudgetTitle: string;
  modelDetailsTabsLabel: string;
  modelTabOverview: string;
  modelTabOverviewLabel: string;
  modelTabBudget: string;
  modelTabBudgetLabel: string;
  modelBudgetUnsaved: string;
  modelStatusEnabled: string;
  modelStatusDisabled: string;
  modelCapabilitiesSection: string;
  modelPricingSection: string;
  modelCatalogSpecs: string;
  modelCurrentBudget: string;
  modelBudgetSummaryDefault: string;
  modelBudgetSummarySaved: string;
  modelBudgetSummaryDirty: string;
  modelBudgetAdjust: string;
  modelBudgetContinue: string;
  modelBudgetContextLabel: string;
  modelBudgetCatalogLimit: string;
  modelBudgetContextHelpAria: string;
  modelBudgetContextHint: string;
  modelBudgetContextCap: string;
  modelBudgetContextPlaceholder: string;
  modelBudgetContextInvalid: string;
  modelBudgetContextUnitHint: string;
  modelBudgetContextBelowMin: string;
  modelBudgetContextAboveCatalog: string;
  modelBudgetPresetDefault: string;
  modelBudgetContextPresetsAria: string;
  modelBudgetSave: string;
  modelBudgetCompactionNote: string;
  modelBudgetSaved: string;
  modelBudgetResetDone: string;
  modelBudgetSaveFailed: string;
  modelBudgetReset: string;
  modelBudgetResetAria: string;
  advancedResetAll: string;
  sidebarEntryLabel: string;
  sidebarEntrySummary: string;
  sidebarEntryFailed: string;
  immediateWriteFailed: string;
  advancedSaveHint: string;
  settingsTabsLabel: string;
  settingsTabOverview: string;
  settingsTabModels: string;
  settingsTabAppearance: string;
  settingsTabAdvanced: string;
  usageAppearanceReset: string;
  appearanceGroupTheme: string;
  appearanceGroupComposer: string;
  appearanceGroupWorkspace: string;
  appearanceGroupPicker: string;
  appearanceThemeLabel: string;
  appearanceThemeHint: string;
  appearanceImmediateNote: string;
  appearanceTheme_native: string;
  appearanceTheme_classic: string;
  appearanceThemeTag_native: string;
  appearanceThemeTag_classic: string;
  appearanceSandboxTitle: string;
  appearanceSandboxNormal: string;
  appearanceSandboxAlert: string;
  appearanceSandboxNormalToggle: string;
  appearanceSandboxAlertToggle: string;
  appearanceSandboxAccount: string;
  appearanceSandboxBackupAccount: string;
  appearanceSandboxComposerHint: string;
  appearanceSandboxMonthlyReadout: string;
  appearanceSidebarForecastPreview: string;
  appearancePillDesc_badge: string;
  appearancePillDesc_concentric: string;
  appearancePillDesc_fill: string;
  appearancePillDesc_bars: string;
  appearancePillDesc_rings: string;
  usageDisplayOffNote: string;
  usagePillLegendConcentric: string;
  usagePillLegendRings: string;
  showSidebarQuotaLabel: string;
  showSidebarQuotaSummary: string;
  showSidebarQuotaOffNote: string;
  sidebarQuotaStyleCollapsedHint: string;
  sidebarQuotaStyleExpand: string;
  sidebarQuotaStyleCollapse: string;
  showComposerUsageLabel: string;
  showComposerUsageSummary: string;
  showComposerUsageHint: string;
  composerUsagePreviewHint: string;
  sidebarQuotaStyleLabel: string;
  sidebarQuotaStyleHint: string;
  sidebarQuotaStyle_segmented: string;
  sidebarQuotaStyle_gauge: string;
  sidebarQuotaStyle_compact: string;
  sidebarQuotaStyleTag_segmented: string;
  sidebarQuotaStyleTag_gauge: string;
  sidebarQuotaStyleTag_compact: string;
  sidebarQuotaStylePreviewQuota: string;
  sidebarQuotaStylePreviewTrend: string;
  sidebarQuotaTabQuota: string;
  sidebarQuotaTabTrend: string;
  sidebarQuotaQuickNav: string;
  sidebarQuotaMonthlyPlan: string;
  sidebarQuotaCycleRemaining: string;
  sidebarQuotaForecastTitle: string;
  sidebarQuotaForecastPending: string;
  sidebarQuotaForecastPendingHint: string;
  sidebarQuotaForecastHitOne: string;
  sidebarQuotaForecastHit: string;
  sidebarQuotaForecastWithin: string;
  sidebarQuotaTrendEmpty: string;
  sidebarQuotaTrendUnavailable: string;
  sidebarQuotaTrendLoading: string;
  sidebarQuotaTrendRetry: string;
  sidebarQuotaTrendToday: string;
  sidebarQuotaTrendAverage: string;
  sidebarQuotaTrendMetricTokens: string;
  sidebarQuotaTrendMetricRequests: string;
  sidebarQuotaTrendMetricSpend: string;
  sidebarQuotaTrendRange7d: string;
  sidebarQuotaTrendRange30d: string;
  sidebarQuotaTrendUtc: string;
  composerUsageLabel: string;
  composerUsageTitle: string;
  composerUsageSessionTab: string;
  composerUsageTodayTab: string;
  composerUsageLoading: string;
  composerUsageUnavailable: string;
  composerUsageRetry: string;
  composerUsageNoGo: string;
  composerUsageRequests: string;
  composerUsageTurns: string;
  composerUsageCacheHit: string;
  composerUsageUncachedInput: string;
  composerUsageCacheRead: string;
  composerUsageCacheWrite: string;
  composerUsageOutput: string;
  composerUsageReasoning: string;
  composerUsageTotal: string;
  composerUsageEstimateHint: string;
  composerUsagePartialCost: string;
  composerUsageNoCost: string;
  composerUsageOfficialCost: string;
  composerUsageSessionStart: string;
  composerUsageTodayHint: string;
  composerUsageNotAdditive: string;
  composerUsageOpenDetails: string;
  composerUsageUnconfigured: string;
  composerUsageTodayEmpty: string;
  composerUsageRefresh: string;
  composerUsagePerTurn: string;
  composerUsageTurnLabel: string;
  composerUsageSessionSource: string;
  composerUsageLast7: string;
  composerUsageTaskLabel: string;
  composerUsageTaskTotal: string;
  composerUsageSessionCount: string;
  composerUsagePeakExtra: string;
  composerUsageMainSession: string;
  composerUsageTeamGroup: string;
  composerUsageSubagentsGroup: string;
  composerUsageOtherSubagentsGroup: string;
  composerUsageTeamMembers: string;
  composerUsageBranchCount: string;
  composerUsageShareCost: string;
  composerUsageShareTokens: string;
  composerUsageShareTokensPartial: string;
  composerUsageMaxDepth: string;
  composerUsageAlreadyViewing: string;
  composerUsageBranchesExpand: string;
  composerUsageBranchesCollapse: string;
  composerUsageCompaction: string;
  composerUsageCompactionCalls: string;
  composerUsageCompactionInclChildren: string;
  composerUsageDescendantsBadge: string;
  composerUsageBranchExternal: string;
  composerUsageBranchMissing: string;
  composerUsageBranchRunning: string;
  composerUsageTaskPending: string;
  composerUsageTaskInProgress: string;
  composerUsageTaskCompleted: string;
  composerUsageMainDetails: string;
  composerUsageBreadcrumbRoot: string;
  composerUsageBack: string;
  composerUsageBranchesTruncated: string;
  composerUsageGapTitle: string;
  composerUsageGapUnpricedModel: string;
  composerUsageGapUnpricedModelNoDetail: string;
  composerUsageGapMissingUsage: string;
  composerUsageGapExternalSubagent: string;
  composerUsageGapSessionUnavailable: string;
  composerUsageGapSessionCorrupt: string;
  composerUsageGapTruncated: string;
  showSidebarQuotaHint: string;
  showModelMultiplierLabel: string;
  showModelMultiplierSummary: string;
  showModelMultiplierHint: string;
  usagePillStyleLabel: string;
  usagePillStylePreviewHint: string;
  usagePillStyle_badge: string;
  usagePillStyle_concentric: string;
  usagePillStyle_fill: string;
  usagePillStyle_bars: string;
  usagePillStyle_rings: string;
  usagePanelStyleLabel: string;
  usagePanelStyleHint: string;
  usagePanelStyle_precision: string;
  usagePanelStyle_tonal: string;
  usagePanelStyle_segmented: string;
  usagePanelStyleTag_precision: string;
  usagePanelStyleTag_tonal: string;
  usagePanelStyleTag_segmented: string;
  accountSwitchPopoverTitle: string;
  accountSwitchCount: string;
  usagePillBorderLabel: string;
  usagePillBorderSummary: string;
  usagePillMonthlyBorderLabel: string;
  usagePillMonthlyBorderSummary: string;
  usagePillMonthlyBorderHint: string;
  usagePillMonthlyBorder_off: string;
  usagePillMonthlyBorder_always: string;
  usagePillMonthlyBorder_alert: string;
  groupConnection: string;
  groupCacheTimeouts: string;
  groupRetryPolicy: string;
  usageDisplayLabel: string;
  usageDisplaySummary: string;
  usageDisplayHint: string;
  usageDisplay_auto: string;
  usageDisplay_always: string;
  usageDisplay_off: string;
  baseURLLabel: string;
  baseURLHint: string;
  proxyURLLabel: string;
  proxyURLHint: string;
  proxyURLInvalid: string;
  refreshMinutesLabel: string;
  refreshMinutesHint: string;
  streamIdleTimeoutMsLabel: string;
  streamIdleTimeoutMsHint: string;
  requestPreparationTimeoutMsLabel: string;
  requestPreparationTimeoutMsHint: string;
  requestTimeoutMsLabel: string;
  requestTimeoutMsHint: string;
  retryModeLabel: string;
  retryModeHint: string;
  retryMode_normal: string;
  retryMode_always: string;
  retryMaxRetriesLabel: string;
  retryMaxRetriesHint: string;
  retryMaxDelayMsLabel: string;
  retryMaxDelayMsHint: string;
  retryStreamClosedLabel: string;
  retryStreamClosedHint: string;
  retryStreamClosedOn: string;
  retryStreamClosedOff: string;
  invalidRetryStreamClosedDetail: string;
  overridden: string;
  tabIssue: string;
  tabUnsaved: string;
  reset: string;
  invalidValue: string;
  invalidUrlDetail: string;
  invalidIntRangeDetail: string;
  invalidIntMinDetail: string;
  invalidNumberRangeDetail: string;
  invalidRetryMaxDelayDetail: string;
  advancedDefaultValue: string;
  advancedDefaultEmpty: string;
  advancedResetField: string;
  advancedUnitApprox: string;
  advancedUnitSeconds: string;
  advancedUnitMinutes: string;
  advancedUnitHours: string;
  advancedUnitDays: string;
  probeConnection: string;
  probeTesting: string;
  probeHint: string;
  probeGoLabel: string;
  probeOk: string;
  probeFailed: string;
  save: string;
  discard: string;
  saving: string;
  savedFailed: string;
  readOnly: string;
  settingsLoading: string;
  unavailable: string;
  navLabel: string;
  pageStatusOn: string;
  pageStatusOff: string;
  pageTitle: string;
  pageSubtitle: string;
  pageTabsLabel: string;
  tabOverview: string;
  tabUsage: string;
  tabAccounts: string;
  tabModels: string;
  tabAppearance: string;
  tabAdvanced: string;
  tabAbout: string;
  pageLoading: string;
  pageUnavailable: string;
  pageCrashTitle: string;
  pageCrashHint: string;
  pageRetry: string;
  openFullPage: string;
  pageDataNote: string;
  overviewTodayRequests: string;
  overviewTodayTokens: string;
  overviewCacheHitRate: string;
  overviewTodaySpend: string;
  overviewTokensFoot: string;
  overviewCacheFoot: string;
  overviewSpendFoot: string;
  overviewManageAccounts: string;
  overviewOpenUsage: string;
  overviewProviderStatus: string;
  overviewWorkspaceTitle: string;
  overviewWorkspaceModels: string;
  overviewWorkspaceModelsCount: string;
  overviewWorkspaceTheme: string;
  overviewOpenModels: string;
  overviewOpenAppearance: string;
  overviewOnboardTitle: string;
  overviewOnboardSub: string;
  overviewOnboardStep1: string;
  overviewOnboardStep2: string;
  overviewOnboardStep3: string;
  overviewOnboardCta: string;
  overviewNoReport: string;
  overviewLoading: string;
  analyticsUnavailable: string;
  accountsPageHint: string;
  aboutTitle: string;
  aboutPackage: string;
  aboutHost: string;
  aboutEntry: string;
  aboutBuild: string;
  aboutDiagnostics: string;
  aboutCopyDiagnostics: string;
  aboutCopiedDiagnostics: string;
  aboutCopyFailed: string;
  aboutExportHint: string;
  aboutRepo: string;
  aboutDocs: string;
  aboutReleases: string;
  aboutOk: string;
  aboutOff: string;
  aboutNa: string;
  aboutHistory: string;
  aboutLastRefresh: string;
  aboutEntryValue: string;
  aboutEntryHidden: string;
};
type OpencodeGoKey = keyof typeof en;
type Translate = (key: OpencodeGoKey, params?: Record<string, unknown>) => string;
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
type OpencodeGoSettings = Partial<OpencodeGoConfig>;
type GoThemeScheme = 'dark' | 'light';
type HostScheme = ObservableSnapshot<GoThemeScheme>;
type OpencodeGoModels = {
  readonly status: 'idle';
} | {
  readonly status: 'loading';
} | {
  readonly status: 'ready';
  readonly count: number;
  readonly preview: readonly string[];
  readonly entries: readonly GoModel[];
  readonly stale?: boolean;
  readonly message?: string;
  readonly refreshing?: boolean;
  readonly updatedAt?: number;
  readonly warning?: string;
} | {
  readonly status: 'failed';
  readonly message?: string;
  readonly updatedAt?: number;
};
declare const IMMEDIATE_TEXT_FIELDS: readonly ['usageDisplay', 'usagePillStyle', 'usagePanelStyle', 'usagePillBorder', 'usagePillMonthlyBorder', 'appearanceTheme', 'showSidebarQuota', 'showComposerUsage', 'sidebarQuotaStyle', 'showModelMultiplier'];
type ImmediateTextField = typeof IMMEDIATE_TEXT_FIELDS[number];
declare const TEXT_FIELDS: readonly ["usageDisplay", "usagePillStyle", "usagePanelStyle", "usagePillBorder", "usagePillMonthlyBorder", "appearanceTheme", "showSidebarQuota", "showComposerUsage", "sidebarQuotaStyle", "showModelMultiplier", "baseURL", "transport", "proxyURL", "refreshMinutes", "streamIdleTimeoutMs", "requestPreparationTimeoutMs", "requestTimeoutMs", "retryMode", "retryMaxRetries", "retryMaxDelayMs", "retryStreamClosed"];
type TextField = typeof TEXT_FIELDS[number];
interface FieldState {
  text: string;
  overridden: boolean;
  invalid: boolean;
}
interface GoAccountsActions {
  setAccountMode: (mode: AccountMode) => Promise<boolean>;
  selectSingleAccount: (ref: string) => Promise<boolean>;
  setAccountEnabled: (ref: string, value: boolean) => Promise<boolean>;
  refreshPool: () => void;
  loadAccounts: () => void;
  addAccount: (name: string, key: string) => Promise<boolean>;
  resetAddition: () => void;
  renameAccount: (ref: string, name: string) => Promise<boolean>;
  removeAccount: (ref: string) => Promise<boolean>;
  replaceAccountKey: (ref: string, key: string) => Promise<boolean>;
}
interface GoAccountView extends GoAccount {
  configured?: boolean;
  writable?: boolean;
  usage?: GoUsage;
  updatedAt?: number;
  stale?: boolean;
  loading?: boolean;
  failed?: boolean;
  problem?: string;
}
interface GoAccountsState {
  entries: readonly GoAccountView[];
  mode: AccountMode;
  activeRef: string;
  pool?: AccountPoolStatus;
  busy: boolean;
  blocked: boolean;
  refreshing: boolean;
  failure?: 'write' | 'remove' | 'read';
}
export declare const OPENCODE_GO_NS = "llm-opencode-go";
interface FormActions {
  edit(field: TextField, text: string): void;
  resetField(field: TextField): void;
  save(): void;
  discard(): void;
}
type SettingsStatus = 'loading' | 'ready' | 'unavailable';
interface FormShell {
  status: SettingsStatus;
  writable: boolean;
  dirty: boolean;
  invalid: boolean;
  saving: boolean;
  failed: boolean;
}
interface OpencodeGoSectionState extends FormShell, Record<TextField, FieldState> {
  accounts: GoAccountsState;
  enabled: boolean;
  sidebarEntry: boolean;
  sidebarEntryFailed: boolean;
  writeFailed?: ImmediateTextField;
  appliedAppearanceTheme: OpencodeGoTheme;
  autoEnableNewModels: boolean;
  knownModelIds: readonly string[];
  deferredModelIds: readonly string[];
  modelVisibility: Readonly<Record<string, boolean>>;
  modelDefaultEffort: Readonly<Record<string, string>>;
  modelContextWindows: Readonly<Record<string, number>>;
  modelBudgetSaving: boolean;
  pickerSaving: boolean;
  pickerFailed: boolean;
  effortFailed: boolean;
  enabledFailed: boolean;
  models: OpencodeGoModels;
  retryInitialDelayMs: number;
}
interface OpencodeGoSectionFace extends FormActions, GoAccountsActions {
  hooks: {
    opencodeGo: SnapshotStore<OpencodeGoSectionState>;
  };
  loadModels(): void;
  setEnabled(next: boolean): void;
  setSidebarEntry(next: boolean): void;
  setAutoEnableNewModels(next: boolean): void;
  setModelEnabled(id: string | readonly string[], next: boolean): Promise<boolean>;
  setModelDefaultEffort(id: string, effort: string | undefined): Promise<boolean>;
  setModelContextWindow(id: string, value: number | null): Promise<boolean>;
}
interface PageOpenHandle {
  subscribe: (listener: () => void) => () => void;
  isAvailable: () => boolean;
  open: () => void;
}
interface OpencodeGoSectionInjected extends OpencodeGoSectionFace {
  t: Translate;
  hostScheme?: HostScheme;
  getLocale?: () => string;
  openPage?: () => void;
  pageOpen?: PageOpenHandle;
  probeConnection?: (input: ConnectionProbeInput) => Promise<ProbeEndpointResult>;
}
type SectionProps = InjectFace<OpencodeGoSectionInjected>;
type OpencodeGoSectionProps = Partial<SectionProps>;
export declare const PAGE_PANEL_ID: MainPanelId;
export declare const PAGE_SIDEBAR_ORDER = 2;
declare const PAGE_TABS: readonly ['overview', 'usage', 'accounts', 'models', 'appearance', 'advanced', 'about'];
type PageTab = typeof PAGE_TABS[number];
export declare function setPageTab(tab: PageTab, accountRef?: string): void;
declare module '@deepseek-ai/dsh-client-ui-slots' {
  interface LocaleNamespaceMap {
    'settings.opencode-go': keyof typeof en;
  }
}
export declare const inject: string[];
export declare function apply(ctx: Context): void;
export type { OpencodeGoKey, OpencodeGoSectionProps, OpencodeGoSectionState, OpencodeGoSettings, PageTab };