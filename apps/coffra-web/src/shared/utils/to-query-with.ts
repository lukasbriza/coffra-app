/**
 * Writes the query of the URL with one parameter set to a value.
 *
 * @param searchParams - the current query; it is not changed
 * @param name - the parameter to set; every earlier occurrence of it is dropped
 * @param value - its new value
 * @returns the whole query, starting with `?`
 */
export const toQueryWith = (searchParams: { toString: () => string }, name: string, value: string): string => {
  const query = new URLSearchParams(searchParams.toString())
  query.set(name, value)

  return `?${query.toString()}`
}
