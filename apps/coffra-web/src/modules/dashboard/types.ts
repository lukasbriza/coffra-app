import type { getScopedI18n } from '@/i18n/server'

/** The translation function of the `dashboard` part of the dictionary. */
export type DashboardTranslate = Awaited<ReturnType<typeof getScopedI18n<'dashboard'>>>
