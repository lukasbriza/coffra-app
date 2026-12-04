/**
 * Works out what share of a total an amount is, in whole tenths of a percent (`509` is 50.9 %).
 *
 * Rounds half up; a negative share rounds by its size, so `-12.25 %` is `-123`.
 *
 * @param part - the amount, may be negative
 * @param total - the amount that is 100 %, must be positive
 * @returns the share in tenths of a percent
 * @throws RangeError when the total is zero
 */
export const shareOf = (part: bigint, total: bigint): number => {
  const size = part < 0n ? -part : part
  // Half of the total is added before the division, because a bigint division drops the remainder.
  const share = Number((size * 2000n + total) / (total * 2n))
  return part < 0n && share > 0 ? -share : share
}
