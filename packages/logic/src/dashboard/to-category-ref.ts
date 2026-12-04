import type { CategoryRef, CategoryTotals } from './types'

/**
 * Reads which category a row of the API belongs to.
 *
 * @param row - the row; the one of the transactions without a category has neither an id nor a name
 * @returns the category, or the marker of the transactions without one
 */
export const toCategoryRef = ({ categoryId, name }: CategoryTotals): CategoryRef =>
  categoryId === null || name === null ? { kind: 'uncategorized' } : { kind: 'category', categoryId, name }
