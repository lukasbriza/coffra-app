import type { Dashboard } from '@lukasbriza/coffra-logic'

import type { getScopedI18n } from '@/i18n/server'
import type { ApiError } from '@/lib/api'

/** The translation function of the `dashboard` part of the dictionary. */
export type DashboardTranslate = Awaited<ReturnType<typeof getScopedI18n<'dashboard'>>>

/**
 * What asking the API for the dashboard comes to.
 *
 * - `loaded` — the data of the period.
 * - `refused` — the API answered with a status instead of the data.
 */
export type DashboardAnswer = { kind: 'loaded'; dashboard: Dashboard } | { kind: 'refused'; error: ApiError }
