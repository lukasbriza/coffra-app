import { MonthTrend } from '../month-trend'

import { SENTENCE, TREND_MONTH_COUNT, shape } from './constants'
import { Skeleton } from './skeleton'

const NO_PATHS = { line: '', below: '', above: '' }

const months = Array.from({ length: TREND_MONTH_COUNT }, (_, index) => ({
  id: String(index),
  short: shape(3),
  name: '',
  income: '',
  expense: '',
  net: { value: '', tone: 'plain' as const },
}))

/**
 * The skeleton of the {@link MonthTrend}: its plot is an empty block, drawn by the stylesheet. The legend has names of
 * the length of the real ones (`Příjmy`, `Výdaje`, `Rozdíl`), because on a narrow card the real legend wraps under the
 * title and takes a row of its own.
 */
export const MonthTrendSkeleton = () => (
  <Skeleton surface="light">
    <MonthTrend
      caption={shape(28)}
      chart={{
        label: '',
        axis: [shape(6), shape(6), shape(6), shape(6)],
        income: NO_PATHS,
        expense: NO_PATHS,
        months,
      }}
      names={{ income: shape(5), expense: shape(5), net: shape(5) }}
      note={SENTENCE}
      title={shape(12)}
    />
  </Skeleton>
)
