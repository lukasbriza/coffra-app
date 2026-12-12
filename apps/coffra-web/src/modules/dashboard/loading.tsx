import {
  EXPENSE_ROW_COUNT,
  INCOME_ROW_COUNT,
  MonthTrendSkeleton,
  RingCardSkeleton,
  SegmentedControlSkeleton,
  ShareListSkeleton,
  VerdictSkeleton,
} from '@lukasbriza/coffra-components'

import { ContentColumns } from './components/content-columns'
import { RingPair } from './components/ring-pair'
import { StateScreen } from './components/state-screen'
import { SKELETON_CAPTION } from './constants'

/**
 * The dashboard while its first data are on the way: the real header and the skeleton of every card, laid out with the
 * same wrappers as the real ones so nothing moves when the data arrive. A change of the period does not show it: that
 * keeps the old data on screen, dimmed.
 *
 * The caption is a run of no-break spaces and the currency switch a skeleton: the header has neither yet, but takes the
 * room and the rows of the real one.
 */
export const LoadingPage = () => (
  <StateScreen
    busy
    caption={SKELETON_CAPTION}
    content={
      <ContentColumns
        left={
          <>
            <MonthTrendSkeleton />
            <ShareListSkeleton rows={INCOME_ROW_COUNT} />
          </>
        }
        right={<ShareListSkeleton rows={EXPENSE_ROW_COUNT} />}
      />
    }
    controls={<SegmentedControlSkeleton />}
  >
    <VerdictSkeleton />
    <RingPair>
      <RingCardSkeleton />
      <RingCardSkeleton />
    </RingPair>
  </StateScreen>
)
