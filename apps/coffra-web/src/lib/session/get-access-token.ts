import 'server-only'

import { getDevAccessToken } from './get-dev-access-token'
import type { GetAccessToken } from './types'

/**
 * The session of the web app: the one place that knows the access token of the current request. Callers depend on this
 * function only, so a real sign-in replaces the implementation here and nowhere else.
 *
 * @returns The access token, or `undefined` when there is none.
 */
export const getAccessToken: GetAccessToken = getDevAccessToken
