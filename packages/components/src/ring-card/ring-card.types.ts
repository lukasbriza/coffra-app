import type { SERIES_COLORS } from './constants'

/** The colour of a slice: its rank, or `other` for the slice of the rest. */
export type SeriesColor = (typeof SERIES_COLORS)[number] | 'other'

/**
 * One slice of a ring with its row of the legend, worded and formatted by the app.
 *
 * @property id - key of the slice, unique in its ring
 * @property color - colour of the slice and of its key in the legend
 * @property d - SVG path of the slice, drawn to `RING_SIZE`
 * @property name - name of the category
 * @property amount - the amount with its currency (`100 800,00 Kč`)
 * @property share - the share of the total of the card (`65,8 %`)
 */
export type RingCardSlice = {
  id: string
  color: SeriesColor
  d: string
  name: string
  amount: string
  share: string
}

/**
 * The ring of a card.
 *
 * @property label - text alternative of the drawing; it lists the slices
 * @property centre - name and share of the largest category, written in the hole of the ring
 * @property slices - the slices in drawing order
 */
export type RingCardChart = {
  label: string
  centre: { name: string; share: string }
  slices: readonly RingCardSlice[]
}

/**
 * Props of {@link RingCard}.
 *
 * @property title - the side and the period (`Výdaje za 6 měsíců`)
 * @property caption - what the card splits and in which currency (`podle kategorií, CZK`)
 * @property total - the total of the side with its currency
 * @property chart - the ring; `null` when the side has no amount
 * @property emptyText - what the card says in place of the ring
 * @property className - extra class, merged after the base one
 */
export type RingCardProps = {
  title: string
  caption: string
  total: string
  chart: RingCardChart | null
  emptyText: string
  className?: string
}
