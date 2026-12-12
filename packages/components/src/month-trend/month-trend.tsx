import clsx from 'clsx'
import { useId } from 'react'

import { MONTH_LABELS_ON_NARROW } from './constants'
import styles from './month-trend.module.css'
import type { MonthTrendProps } from './month-trend.types'
import { TrendDrawing } from './trend-drawing'
import { TrendMonths } from './trend-months'

/**
 * The period month by month: the income, the expense and the gap between them, so a month that broke the pattern stands
 * out. A card of the light content. The figures of a month show on hover and on focus.
 */
export const MonthTrend = ({ title, caption, names, chart, note, className }: MonthTrendProps) => {
  const titleId = useId()
  const hasLoss = chart.months.some(({ net }) => net.tone === 'negative')

  return (
    <section aria-labelledby={titleId} className={clsx(styles.card, className)}>
      <div className={styles.head}>
        <div className={styles.heading}>
          <h2 className={styles.title} id={titleId}>
            {title}
          </h2>
          <p className={styles.caption}>{caption}</p>
        </div>
        <ul className={styles.legend}>
          <li className={styles.legendItem}>
            <span className={styles.swatch} data-mark="income" />
            {names.income}
          </li>
          <li className={styles.legendItem}>
            <span className={styles.swatch} data-mark="expense" />
            {names.expense}
          </li>
          <li className={styles.legendItem}>
            <span className={styles.swatch} data-loss={hasLoss || undefined} data-mark="net" />
            {names.net}
          </li>
        </ul>
      </div>
      <div className={styles.chart}>
        {/* The amounts of the axis only measure the drawing; its accessible name and the months carry the figures. */}
        <div aria-hidden="true" className={styles.axis}>
          {chart.axis.map((label) => (
            <span key={label}>{label}</span>
          ))}
        </div>
        <div className={styles.plot}>
          <div className={styles.frame}>
            <TrendDrawing expense={chart.expense} income={chart.income} label={chart.label} />
            <TrendMonths months={chart.months} names={names} />
          </div>
          <div
            aria-hidden="true"
            className={styles.labels}
            data-dense={chart.months.length > MONTH_LABELS_ON_NARROW || undefined}
          >
            {chart.months.map(({ id, short }) => (
              <span key={id}>{short}</span>
            ))}
          </div>
        </div>
      </div>
      <p className={styles.note}>{note}</p>
    </section>
  )
}
