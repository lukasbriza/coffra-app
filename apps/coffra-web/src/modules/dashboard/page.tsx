import { MonthTrend, RingCard, ShareList, Sum, Verdict } from '@lukasbriza/coffra-components'
import { buildDashboardView, parsePeriod, PERIODS } from '@lukasbriza/coffra-logic'
import type { Metadata } from 'next'

import { getScopedI18n } from '@/i18n/server'
import { loadDashboard } from '@/lib/api'
import { PeriodNavigationContext } from '@/shared/context/period-navigation'
import type { WebPage, WebSearchPageProps } from '@/shared/types'

import { BusyPageBand } from './components/busy-page-band'
import { BusyPageContent } from './components/busy-page-content'
import { ContentColumns } from './components/content-columns'
import { CurrencySwitch } from './components/currency-switch'
import { PageHeader } from './components/page-header'
import { PeriodSwitch } from './components/period-switch'
import { RingPair } from './components/ring-pair'
import { SelectedCurrency } from './components/selected-currency'
import {
  toMonthTrendProps,
  toRingCardProps,
  toShareListProps,
  toSumProps,
  toVerdictProps,
  toWindowCaption,
} from './utils'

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
 * renders a panel for every currency; the client shows the one in the URL. A change of the period navigates, a change
 * of the currency stays on the client. The band answers whether more was earned than spent and splits both sides by
 * category; the content below it shows the period month by month and lists every category of both sides.
 *
 * @returns The page.
 * @throws {Error} When the API refuses the request.
 */
export const DashboardPage: WebPage<WebSearchPageProps> = async ({ params, searchParams }) => {
  const [{ locale }, query] = await Promise.all([params, searchParams])
  const period = parsePeriod(query.period)
  const [t, navigation, dashboard] = await Promise.all([
    getScopedI18n('dashboard'),
    getScopedI18n('navigation'),
    loadDashboard(period),
  ])

  const views = dashboard.currencies
    .map(({ currency }) => buildDashboardView(dashboard, { currency }))
    .filter((view) => view.kind === 'totals')
  const bandPanels = views.map((view) => ({
    currency: view.currency,
    content: (
      <>
        <Verdict {...toVerdictProps(view, locale, t)}>
          <Sum {...toSumProps(view, locale, t)} />
        </Verdict>
        <RingPair>
          <RingCard {...toRingCardProps(view, 'expense', locale, t)} />
          <RingCard {...toRingCardProps(view, 'income', locale, t)} />
        </RingPair>
      </>
    ),
  }))
  const contentPanels = views.map((view) => ({
    currency: view.currency,
    content: (
      <ContentColumns
        left={
          <>
            <MonthTrend {...toMonthTrendProps(view, locale, t)} />
            <ShareList {...toShareListProps(view, 'income', locale, t)} />
          </>
        }
        right={<ShareList {...toShareListProps(view, 'expense', locale, t)} />}
      />
    ),
  }))

  const periodOptions = PERIODS.map((value) => ({ value, label: t(`period.${value}`) }))

  return (
    <PeriodNavigationContext>
      <BusyPageBand>
        <PageHeader
          actionLabel={navigation('addTransaction')}
          caption={toWindowCaption(dashboard, locale, t)}
          title={t('title')}
        >
          <CurrencySwitch currencies={views.map(({ currency }) => currency)} label={t('controls.currency')} />
          <PeriodSwitch label={t('controls.period')} options={periodOptions} value={period} />
        </PageHeader>
        <SelectedCurrency panels={bandPanels} />
      </BusyPageBand>
      <BusyPageContent>
        <SelectedCurrency panels={contentPanels} />
      </BusyPageContent>
    </PeriodNavigationContext>
  )
}
