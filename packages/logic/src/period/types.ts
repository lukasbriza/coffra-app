import type { paths } from '@lukasbriza/coffra-api'

/**
 * The period of the dashboard, as the API names it: `3m`, `6m` or `1y`.
 */
export type Period = NonNullable<NonNullable<paths['/api/dashboard']['get']['parameters']['query']>['period']>
