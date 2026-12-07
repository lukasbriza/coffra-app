import { Sum } from '../sum'
import { Verdict } from '../verdict'

import { AMOUNT, shape } from './constants'
import { Skeleton } from './skeleton'

const term = { name: shape(8), caption: shape(12), value: AMOUNT }

/**
 * The skeleton of the {@link Verdict} with its {@link Sum}. The net is as wide as the real one without its unit (nine
 * letters are 330 px at the size of the net, the real figure is 329): a wider shape would push the sum under the verdict
 * where the real one has it beside it.
 */
export const VerdictSkeleton = () => (
  <Skeleton surface="band">
    <Verdict amount={{ value: shape(9), unit: '', tone: 'plain' }} caption={shape(30)} text={shape(32)}>
      <Sum expense={term} income={term} investable={{ ...term, value: shape(5) }} />
    </Verdict>
  </Skeleton>
)
