import 'server-only'

import { getServerEnv } from '@/lib/env'

import type { GetAccessToken } from './types'

/**
 * Development implementation of the session: the token from `COFFRA_DEV_ACCESS_TOKEN`, read once with the server
 * environment.
 *
 * @returns The development token, or `undefined` when none is set.
 */
export const getDevAccessToken: GetAccessToken = () => Promise.resolve(getServerEnv().devAccessToken)
