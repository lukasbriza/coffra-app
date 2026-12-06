import type { SeriesColor } from '../ring-card'

/**
 * One category of a list, worded and formatted by the app.
 *
 * @property id - key of the row, unique in its list
 * @property color - colour of the key and of the bar: the rank of the category in the ring, or `other` for the rest
 * @property uncategorized - the row of the transactions without a category; its name is set apart
 * @property name - name of the category
 * @property amount - the amount with its currency (`100 800,00 Kč`)
 * @property fill - how much of the bar is filled, as a CSS width (`65.8%`)
 * @property shares - the shares in words (`65,8 % výdajů · 32,3 % příjmů`)
 */
export type ShareListRow = {
  id: string
  color: SeriesColor
  uncategorized?: boolean
  name: string
  amount: string
  fill: string
  shares: string
}

/**
 * Props of {@link ShareList}.
 *
 * @property title - the side the list shows (`Kategorie výdajů`)
 * @property caption - the period, the currency and what the shares are of
 * @property rows - the categories in the order to show them; none when the side has no amount
 * @property emptyText - what the card says in place of the list
 * @property className - extra class, merged after the base one
 */
export type ShareListProps = {
  title: string
  caption: string
  rows: readonly ShareListRow[]
  emptyText: string
  className?: string
}
