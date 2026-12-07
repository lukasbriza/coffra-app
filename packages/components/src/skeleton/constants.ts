import { RING_SIZE, type RingCardSlice } from '../ring-card'

/**
 * Stands in for a word the skeleton does not know: as many letters as the shape should be wide. The stylesheet makes the
 * text invisible, so only its length and the line it sets remain.
 *
 * @param length - how many letters wide the shape is
 * @returns the placeholder
 */
export const shape = (length: number): string => 'x'.repeat(length)

/**
 * A sentence of placeholder words, so the note under the trend takes as many lines as text does. The real note is one
 * line today (six words of five letters are 240 px at the size of the note, the real line is about 270): a longer
 * sentence would make the skeleton one line taller than the card. A longer real note needs a longer sentence here.
 */
export const SENTENCE = Array.from({ length: 6 }, () => shape(5)).join(' ')

/** The amounts of the skeleton, as wide as an amount with its currency. */
export const AMOUNT = shape(11)

/** The share of the skeleton, as wide as a share in percent. */
export const SHARE = shape(5)

/** A ring of the size of the design, drawn as one path (the hole is the second contour, wound the other way). */
export const RING_PATH = [
  `M${RING_SIZE.outer} 0A${RING_SIZE.outer} ${RING_SIZE.outer} 0 1 1 ${-RING_SIZE.outer} 0A${RING_SIZE.outer} ${RING_SIZE.outer} 0 1 1 ${RING_SIZE.outer} 0Z`,
  `M${RING_SIZE.inner} 0A${RING_SIZE.inner} ${RING_SIZE.inner} 0 1 0 ${-RING_SIZE.inner} 0A${RING_SIZE.inner} ${RING_SIZE.inner} 0 1 0 ${RING_SIZE.inner} 0Z`,
].join('')

/** The rows of the legend of the ring card, as many as the largest ring has. */
export const RING_SLICES: readonly RingCardSlice[] = (['1', '2', '3', '4', '5', 'other'] as const).map((id, index) => ({
  id,
  color: id === 'other' ? 'other' : (Number(id) as 1 | 2 | 3 | 4 | 5),
  d: index === 0 ? RING_PATH : '',
  name: shape(14),
  amount: AMOUNT,
  share: SHARE,
}))

/** The months of the skeleton of the trend, as many as the default period has. */
export const TREND_MONTH_COUNT = 6

/** The rows of the list of income categories the skeleton draws. */
export const INCOME_ROW_COUNT = 1

/** The rows of the list of expense categories the skeleton draws. */
export const EXPENSE_ROW_COUNT = 7
