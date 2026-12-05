import type { Locale } from '@/i18n/config'
import cs from '@/i18n/locales/cs'
import en from '@/i18n/locales/en'
import type { DashboardTranslate } from '@/modules/dashboard/types'

const DICTIONARIES = { cs: cs.dashboard, en: en.dashboard }

/**
 * Builds a translation function of the dashboard over a real dictionary. The one of the app needs a request of Next.
 *
 * @param locale - the dictionary to read
 * @returns the function: a dotted key and its parameters give the text
 */
export const translateDashboard = (locale: Locale): DashboardTranslate =>
  ((key: string, parameters: Record<string, string | number> = {}) => {
    let node: unknown = DICTIONARIES[locale]
    for (const part of key.split('.')) {
      node = (node as Record<string, unknown>)[part]
    }

    let text = node as string
    for (const [name, value] of Object.entries(parameters)) {
      text = text.replace(`{${name}}`, String(value))
    }

    return text
  }) as DashboardTranslate
