import { Fragment } from 'react'
import {
  cacheHitRateOf,
  formatShare,
  historyCompactParts,
  historyMoney,
  historyMoneyParts,
  historyNumber,
  percentOf,
} from '../../shared/formatters.ts'
import { type AnalyticsRange, type AnalyticsReport } from '../../shared/contracts.ts'
import { formatTranslated } from './usage-shared.tsx'
import { dayText } from '../format.ts'
import type { en, Translate } from '../i18n/index.ts'
import { TOKEN_PARTS, TOKEN_PART_LABELS } from './analytics-data.ts'
import css from './AnalyticsDialog.module.css'

const RANGE_SUMMARY_LABELS = {
  today: 'analyticsRangeSummary_today',
  '7d': 'analyticsRangeSummary_7d',
  '30d': 'analyticsRangeSummary_30d',
  '90d': 'analyticsRangeSummary_90d',
} as const satisfies Record<AnalyticsRange, keyof typeof en>

function translateParam(t: Translate, key: keyof typeof en, params: Record<string, unknown>): string {
  return formatTranslated((k, p) => t(k as keyof typeof en, p), key, params)
}

export function OverviewBand({
  report,
  range,
  t,
  locale,
}: {
  report: AnalyticsReport
  range: AnalyticsRange
  t: Translate
  locale?: string
}) {
  const c = report.totals
  const byDay = report.byDay ?? []
  const days = byDay.length > 0 ? byDay.length : (report.period === 'today' ? 1 : Number(report.period.slice(0, -1)))
  const activeDays = byDay.filter(d => d.requests !== '0').length
  const totalTokens = BigInt(c.tokens)
  const nonCache = BigInt(c.inputTokens) + BigInt(c.outputTokens)
  const dateRangeText = byDay.length > 1
    ? `${dayText(byDay[0]!.day, locale)} – ${dayText(byDay.at(-1)!.day, locale)}`
    : byDay[0]
      ? dayText(byDay[0].day, locale)
      : ''
  const activeDaysText = byDay.length > 1
    ? translateParam(t, 'analyticsActiveDaysRatio', { active: activeDays, total: byDay.length })
    : c.requests === '0'
      ? t('analyticsNoActivityToday')
      : t('analyticsActiveToday')
  const compactTok = historyCompactParts(c.tokens, locale)
  const moneyParts = historyMoneyParts(c.costMicroCents, locale)
  const mixParts = TOKEN_PARTS.map(part => {
    const val = BigInt(c[part])
    return { part, value: c[part], pct: percentOf(val, totalTokens) }
  })

  return (
    <section
      className={css.overviewBand}
      data-solo="true"
      aria-label={t('analyticsSubtitle')}
    >
      <div className={css.overviewHistory}>
        <div className={css.bandKicker}>
          <span className={css.bandKickerLeft}>
            <span className={css.bandKickerTitle}>{t(RANGE_SUMMARY_LABELS[range])}</span>
            {dateRangeText ? <span className={css.bandKickerMono}>{dateRangeText}</span> : null}
          </span>
          <span className={css.bandKickerMono}>{activeDaysText}</span>
        </div>

        <div className={css.kpis}>
          <div className={css.amountKpi}>
            <span>{t('analyticsSpend')}</span>
            <strong>
              {moneyParts.map((part, index) => (
                part.type === 'currency'
                  ? <span key={index} className={css.kpiUnitPrefix}>{part.value}</span>
                  : <Fragment key={index}>{part.value}</Fragment>
              ))}
            </strong>
            <small>
              {days > 1
                ? `${t('analyticsDailyAverage')} ${historyMoney(String(BigInt(c.costMicroCents) / BigInt(days)), locale)}`
                : `${report.byModel.length} ${t(report.byModel.length === 1 ? 'analyticsModelOne' : 'analyticsModels')}`}
            </small>
          </div>

          <div>
            <span>{t('analyticsTotalTokens')}</span>
            <strong title={historyNumber(c.tokens, locale)}>
              {compactTok.num}
              {compactTok.unit ? <span className={css.kpiUnitSuffix}>{compactTok.unit}</span> : null}
            </strong>
            <small>
              {days > 1
                ? `${t('analyticsDailyAverage')} ${historyNumber(String(totalTokens / BigInt(days)), locale, true)}`
                : `${t('analyticsNonCache')} ${historyNumber(String(nonCache), locale, true)}`}
            </small>
          </div>

          <div>
            <span>{t('analyticsRequests')}</span>
            <strong>{historyNumber(c.requests, locale)}</strong>
            <small>
              {days > 1
                ? (() => {
                    const total = BigInt(c.requests)
                    const avg = total > 0n && total < BigInt(days)
                      ? (Number(total) / days).toFixed(1)
                      : historyNumber(String(total / BigInt(days)), locale)
                    return `${t('analyticsDailyAverage')} ${avg}`
                  })()
                : `${t('analyticsAvgPerReq')} ${historyNumber(String(BigInt(c.requests) > 0n ? totalTokens / BigInt(c.requests) : 0n), locale, true)}`}
            </small>
          </div>

          <div>
            <span>{t('analyticsCacheHit')}</span>
            <strong>
              <span>{cacheHitRateOf(c).toFixed(1)}</span>
              <em>%</em>
            </strong>
            <small>{t('analyticsCacheRead')} {historyNumber(c.cacheReadTokens, locale, true)}</small>
          </div>
        </div>

        <div className={css.mixFooter} aria-label={t('analyticsTokenMix')}>
          <div className={css.mixBar} aria-hidden="true">
            {mixParts.map(({ part, pct }) => (
              pct > 0
                ? <span key={part} className={css.mixSeg} data-part={part} style={{ flex: `${Math.max(0.8, pct)} 0 0` }} />
                : null
            ))}
          </div>
          <div className={css.mixLegend}>
            {mixParts.map(({ part, value, pct }) => (
              <span key={part} className={css.mixItem}>
                <i data-part={part} />
                <span>{t(TOKEN_PART_LABELS[part])}</span>
                <b className={css.mixVal}>{historyNumber(value, locale, true)}</b>
                <span className={css.mixPct}>{formatShare(pct)}</span>
              </span>
            ))}
          </div>
        </div>
      </div>

    </section>
  )
}
