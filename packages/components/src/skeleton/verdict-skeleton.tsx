import { Sum } from '../sum'
import { Verdict } from '../verdict'

import { AMOUNT, shape } from './constants'
import { Skeleton } from './skeleton'

const term = { name: shape(8), caption: shape(12), value: AMOUNT }

/** The skeleton of the {@link Verdict} with its {@link Sum}. */
export const VerdictSkeleton = () => (
  <Skeleton surface="band">
    <Verdict amount={{ value: shape(10), unit: '', tone: 'plain' }} caption={shape(30)} text={shape(32)}>
      <Sum expense={term} income={term} investable={{ ...term, value: shape(5) }} />
    </Verdict>
  </Skeleton>
)
