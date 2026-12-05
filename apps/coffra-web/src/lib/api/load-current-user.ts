import 'server-only'

import { getApi } from './get-api'
import type { CurrentUser } from './types'

/**
 * Loads the signed-in user for the frame of the page.
 *
 * It never fails: a layout error escapes the error boundary of its own segment, so a missing token would take down the
 * whole app. The page below reports the problem. The log carries the status or the kind of the error, never the token
 * or the answer.
 *
 * @returns the user, or `undefined` when the API refuses the request or cannot be reached
 */
export const loadCurrentUser = async (): Promise<CurrentUser | undefined> => {
  try {
    const { data, response } = await getApi().fetchClient.GET('/api/users/me')

    if (data === undefined) {
      // eslint-disable-next-line no-console -- the only trace of a failure that is not passed on
      console.error(`GET /api/users/me answered ${String(response.status)}`)
    }

    return data
  } catch (error) {
    // eslint-disable-next-line no-console -- the only trace of a failure that is not passed on
    console.error(`GET /api/users/me failed: ${error instanceof Error ? error.name : 'unknown error'}`)

    return undefined
  }
}
