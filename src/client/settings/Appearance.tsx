import shared from './Section.module.css'
import css from './Appearance.module.css'
import { Switch } from '@deepseek-ai/dsh-client-ui-primitives/client'
import type { Translate } from '../i18n/index.ts'
import { GO_THEME_TOKENS, themeStyle } from '../theme/tokens.ts'
import { useHostScheme } from '../theme/host-scheme.ts'
import type { TextField, OpencodeGoSectionState } from './controller.ts'
import {
  DEFAULT_SHOW_MODEL_MULTIPLIER,
  OPENCODE_GO_THEMES,
} from '../../shared/contracts.ts'
import { HintMark } from './Fields.tsx'

const APPEARANCE_TAB_FIELDS = ['appearanceTheme', 'showComposerUsage', 'showModelMultiplier'] as const

export function AppearanceSettings({ state, t, disabled, saving, onEdit, resetField, setSidebarEntry, surface = 'settings' }: {
  state: OpencodeGoSectionState
  t: Translate
  disabled: boolean
  saving: boolean
  onEdit: (field: TextField, text: string) => void
  resetField: (field: TextField) => void
  setSidebarEntry?: (next: boolean) => void
  surface?: 'settings' | 'page'
}) {
  const scheme = useHostScheme()
  const locked = disabled || state.saving

  const composerUsageEnabled = state.showComposerUsage.text !== 'false'
  const themeId = 'opencode-go-appearance-theme'
  const themeDescribedBy = state.appearanceTheme.invalid ? `${themeId}-hint ${themeId}-error` : `${themeId}-hint`
  const canReset = APPEARANCE_TAB_FIELDS.some(field => state[field]?.overridden || state[field]?.invalid)
  const writeFailed = state.writeFailed !== undefined
    && (APPEARANCE_TAB_FIELDS as readonly string[]).includes(state.writeFailed)

  return <div className={css.root} data-surface={surface}>
    <section className={css.group}>
      <div className={css.groupHeader}>
        <span className={css.groupTitle}>{t('appearanceGroupTheme')}</span>
        <span className={css.groupNote}>{t('appearanceImmediateNote')}</span>
      </div>
      <div className={css.groupCard}>
        <fieldset className={css.fieldset} role="radiogroup" aria-labelledby={`${themeId}-label`}
          aria-describedby={themeDescribedBy} aria-invalid={state.appearanceTheme.invalid || undefined}>
          <legend id={`${themeId}-label`} className={css.srOnly}>{t('appearanceThemeLabel')}</legend>
          <p id={`${themeId}-hint`} className={css.srOnly}>{t('appearanceThemeHint')}</p>
          <div className={css.themeGrid}>
            {OPENCODE_GO_THEMES.map(value => {
              const selected = state.appearanceTheme.text === value
              return <label key={value} className={css.pickCard}
                data-selected={selected} data-disabled={locked}>
                <input type="radio" name={themeId} value={value} className={css.srOnly}
                  aria-label={t(`appearanceTheme_${value}`)}
                  checked={selected} disabled={locked} aria-describedby={themeDescribedBy}
                  onChange={() => { onEdit('appearanceTheme', value) }} />
                <span className={css.themeTop} style={themeStyle(GO_THEME_TOKENS[value][scheme])}>
                  <span className={css.themeTitle} data-theme-id={value}>{t(`appearanceTheme_${value}`)}</span>
                  <span className={css.themeSwatches} aria-hidden="true">
                    <i className={css.swatchAccent} />
                    <i className={css.swatchSuccess} />
                    <i className={css.swatchWarn} />
                  </span>
                </span>
                <span className={css.themeSub}>{t(`appearanceThemeTag_${value}`)}</span>
              </label>
            })}
          </div>
          {state.appearanceTheme.invalid
            ? <p id={`${themeId}-error`} className={shared.rowInvalid} role="alert">{t('invalidValue')}</p> : null}
        </fieldset>
      </div>
    </section>

    <section className={css.group}>
      <div className={css.groupHeader}>
        <span className={css.groupTitle}>{t('appearanceGroupComposer')}</span>
      </div>
      <div className={css.groupCard}>
        <div className={css.switchRow}>
          <div className={shared.settingCopy}>
            <div className={shared.rowLabel}>
              <span className={shared.rowTitle}>{t('showComposerUsageLabel')}</span>
              <HintMark hint={t('showComposerUsageHint')} />
            </div>
            <p className={shared.settingDesc}>{t('showComposerUsageSummary')}</p>
          </div>
          <Switch checked={composerUsageEnabled} label={t('showComposerUsageLabel')}
            disabled={locked}
            onChange={next => { onEdit('showComposerUsage', String(next)) }} />
        </div>
      </div>
    </section>

    {setSidebarEntry && <section className={css.group}>
      <div className={css.groupHeader}>
        <span className={css.groupTitle}>{t('appearanceGroupWorkspace')}</span>
      </div>
      <div className={css.groupCard}>
          <div className={css.switchRow}>
            <div className={shared.settingCopy}>
              <span className={shared.rowTitle}>{t('sidebarEntryLabel')}</span>
              <p className={shared.settingDesc}>{t('sidebarEntrySummary')}</p>
            </div>
            <Switch checked={state.sidebarEntry} label={t('sidebarEntryLabel')}
              disabled={locked || state.pickerSaving} onChange={setSidebarEntry} />
          </div>
          {state.sidebarEntryFailed ? <p className={`${shared.failedNote} ${css.rowAlert}`} role="alert">{t('sidebarEntryFailed')}</p> : null}
      </div>
    </section>}

    <section className={css.group}>
      <div className={css.groupHeader}>
        <span className={css.groupTitle}>{t('appearanceGroupPicker')}</span>
      </div>
      <div className={css.groupCard}>
        <div className={css.switchRow}>
          <div className={shared.settingCopy}>
            <div className={shared.rowLabel}>
              <span className={shared.rowTitle}>{t('showModelMultiplierLabel')}</span>
              <HintMark hint={t('showModelMultiplierHint')} />
            </div>
            <p className={shared.settingDesc}>{t('showModelMultiplierSummary')}</p>
          </div>
          <Switch checked={(state.showModelMultiplier?.text ?? String(DEFAULT_SHOW_MODEL_MULTIPLIER)) !== 'false'}
            label={t('showModelMultiplierLabel')}
            disabled={locked}
            onChange={next => { onEdit('showModelMultiplier', String(next)) }} />
        </div>
      </div>
    </section>

    {writeFailed ? <p className={shared.failedNote} role="alert">{t('immediateWriteFailed')}</p> : null}
    <div className={css.footer}>
      <button type="button" className={shared.reset}
        disabled={disabled || saving || !canReset}
        onClick={() => {
          for (const field of APPEARANCE_TAB_FIELDS) {
            if (state[field]?.overridden || state[field]?.invalid) resetField(field)
          }
        }}>
        {t('usageAppearanceReset')}
      </button>
    </div>
  </div>
}
