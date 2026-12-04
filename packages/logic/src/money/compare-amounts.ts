/**
 * Compares two amounts for sorting, the smaller first.
 *
 * @returns `-1` when `a` is smaller, `1` when it is larger, `0` when they are equal
 */
export const compareAmounts = (a: bigint, b: bigint): -1 | 0 | 1 => {
  if (a === b) {
    return 0
  }
  return a < b ? -1 : 1
}
