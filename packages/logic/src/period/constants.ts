import type { Period } from './types'

/**
 * Every period the dashboard offers, shortest first. `satisfies` rejects a value the API does not know; the spec of
 * `parsePeriod` rejects a period of the API that is missing here.
 */
export const PERIODS = ['3m', '6m', '1y'] as const satisfies readonly Period[]

/**
 * The period the dashboard opens with. The API itself answers `3m` when the parameter is left out; the design opens
 * on six months.
 */
export const DEFAULT_PERIOD: Period = '6m'
