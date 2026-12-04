/**
 * Returns the access token of the current user for calls of the API.
 *
 * @returns The token, or `undefined` when there is none (the API then answers 401).
 */
export type GetAccessToken = () => Promise<string | undefined>
