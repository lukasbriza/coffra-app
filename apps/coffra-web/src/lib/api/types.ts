import type { paths } from '@lukasbriza/coffra-api'

/** The signed-in user, as `GET /api/users/me` answers. */
export type CurrentUser = paths['/api/users/me']['get']['responses'][200]['content']['application/json']
