import { useId } from 'react'

import { TREND_GRID, TREND_VIEW_BOX } from './constants'
import styles from './month-trend.module.css'
import type { MonthTrendChart } from './month-trend.types'

/**
 * The lines and areas of the trend. The gain is the area under the income clipped to what is above the expense, the
 * loss the area under the expense clipped to what is above the income, so the colour changes where the lines cross.
 */
export const TrendDrawing = ({ label, income, expense }: Pick<MonthTrendChart, 'label' | 'income' | 'expense'>) => {
  const id = useId()
  const aboveExpenseId = `${id}above-expense`
  const aboveIncomeId = `${id}above-income`

  return (
    <svg aria-label={label} className={styles.drawing} preserveAspectRatio="none" role="img" viewBox={TREND_VIEW_BOX}>
      <defs>
        <clipPath id={aboveExpenseId}>
          <path d={expense.above} />
        </clipPath>
        <clipPath id={aboveIncomeId}>
          <path d={income.above} />
        </clipPath>
      </defs>
      <path className={styles.grid} d={TREND_GRID} vectorEffect="non-scaling-stroke" />
      <path className={styles.expenseArea} d={expense.below} data-layer="expense" />
      <path className={styles.gainArea} clipPath={`url(#${aboveExpenseId})`} d={income.below} data-layer="gain" />
      <path className={styles.lossArea} clipPath={`url(#${aboveIncomeId})`} d={expense.below} data-layer="loss" />
      <path
        className={styles.expenseLine}
        d={expense.line}
        data-layer="expense-line"
        vectorEffect="non-scaling-stroke"
      />
      <path className={styles.incomeLine} d={income.line} data-layer="income-line" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}
