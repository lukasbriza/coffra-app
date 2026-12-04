/**
 * Reads the development access token of the web app from the environment.
 *
 * @param env - The process environment; reads `COFFRA_DEV_ACCESS_TOKEN` and `NODE_ENV`.
 * @returns The token without surrounding white space, or `undefined` when the variable is missing or empty.
 * @throws {Error} When a token is set and `NODE_ENV` is `production`. The message names the variable, never the value.
 */
export const parseDevAccessToken = (env: Readonly<Record<string, string | undefined>>): string | undefined => {
  const value = env.COFFRA_DEV_ACCESS_TOKEN?.trim()

  if (value === undefined || value === '') {
    return undefined
  }

  if (env.NODE_ENV === 'production') {
    throw new Error(
      'COFFRA_DEV_ACCESS_TOKEN is for development only: remove it, or leave it empty, when NODE_ENV is production.',
    )
  }

  return value
}
