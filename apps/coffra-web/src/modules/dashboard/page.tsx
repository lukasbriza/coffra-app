import { Amount } from '@lukasbriza/coffra-components'
import { buildDashboardView, parsePeriod } from '@lukasbriza/coffra-logic'
import type { Metadata } from 'next'

import { getScopedI18n } from '@/i18n/server'
import { PageBand, PageContent } from '@/layout/page-frame'
import { loadDashboard } from '@/lib/api'
import type { WebPage, WebSearchPageProps } from '@/shared/types'

import { PageHeader } from './components/page-header'
import { SelectedCurrency } from './components/selected-currency'
import { toNetAmountProps } from './utils'

/**
 * Builds the dashboard's metadata from the dictionary of the current locale.
 *
 * @returns The page title.
 */
export const generateMetadata = async (): Promise<Metadata> => {
  const t = await getScopedI18n('dashboard')

  return {
    title: t('title'),
  }
}

/**
 * The dashboard at the locale root (`/[locale]?period=&currency=`). It loads the totals of the period on the server and
 * renders a panel for every currency; the client shows the one in the URL. Only the header and the net amount in the
 * band for now, the content below it is empty.
 *
 * @returns The page.
 * @throws {Error} When the API refuses the request.
 */
export const DashboardPage: WebPage<WebSearchPageProps> = async ({ params, searchParams }) => {
  const [{ locale }, { period }] = await Promise.all([params, searchParams])
  const [t, navigation, dashboard] = await Promise.all([
    getScopedI18n('dashboard'),
    getScopedI18n('navigation'),
    loadDashboard(parsePeriod(period)),
  ])

  const panels = dashboard.currencies
    .map(({ currency }) => buildDashboardView(dashboard, { currency }))
    .filter((view) => view.kind === 'totals')
    .map((view) => ({ currency: view.currency, content: <Amount {...toNetAmountProps(view, locale)} /> }))

  return (
    <>
      <PageBand>
        <PageHeader actionLabel={navigation('addTransaction')} title={t('title')} />
        <SelectedCurrency panels={panels} />
      </PageBand>
      <PageContent />
    </>
  )
}
