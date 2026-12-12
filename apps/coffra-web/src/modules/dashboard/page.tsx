import { MonthTrend, Notice, RingCard, ShareList, Sum, Verdict } from '@lukasbriza/coffra-components'
import { buildDashboardView, DEFAULT_PERIOD, parsePeriod, PERIODS } from '@lukasbriza/coffra-logic'
import type { Metadata } from 'next'
import { redirect } from 'next/navigation'

import { getScopedI18n } from '@/i18n/server'
import { PageMain } from '@/layout/page-frame'
import { formatDateRange } from '@/lib/format'
import { PeriodNavigationContext } from '@/shared/context/period-navigation'
import type { WebPage, WebSearchPageProps } from '@/shared/types'

import { BackLink } from './components/back-link'
import { BusyPageBand } from './components/busy-page-band'
import { BusyPageContent } from './components/busy-page-content'
import { ContentColumns } from './components/content-columns'
import { CurrencySwitch } from './components/currency-switch'
import { PageHeader } from './components/page-header'
import { PeriodSwitch } from './components/period-switch'
import { RingPair } from './components/ring-pair'
import { SelectedCurrency } from './components/selected-currency'
import { StateScreen } from './components/state-screen'
import {
  loadAnswer,
  toDefaultPeriodPath,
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
 * Three states have no figures and show a notice under the real header: a window without a transaction, a lapsed
 * session (401) and, for a period the API does not offer (400), nothing at all: the reader goes back to the default
 * period. Any other failure is thrown to the `error.tsx` of the route.
 *
 * @returns The page.
 * @throws {Error} When the API fails, or refuses the default period.
 */
export const DashboardPage: WebPage<WebSearchPageProps> = async ({ params, searchParams }) => {
  const [{ locale }, query] = await Promise.all([params, searchParams])
  const period = parsePeriod(query.period)
  const [t, navigation, answer] = await Promise.all([
    getScopedI18n('dashboard'),
    getScopedI18n('navigation'),
    loadAnswer(period),
  ])

  if (answer.kind === 'refused') {
    const { error } = answer

    if (error.status === 401) {
      return (
        <StateScreen period={period}>
          <Notice
            action={<BackLink href={`/${locale}`}>{t('states.expired.action')}</BackLink>}
            icon="lock"
            role="alert"
            title={t('states.expired.title')}
          >
            {t('states.expired.text')}
          </Notice>
        </StateScreen>
      )
    }

    // A period the API does not offer goes back to the default one; the default itself is not retried, or it would loop.
    if (error.status === 400 && period !== DEFAULT_PERIOD) {
      redirect(toDefaultPeriodPath(locale, query.currency))
    }

    throw error
  }

  const { dashboard } = answer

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

  if (views.length === 0) {
    const range = formatDateRange(locale, dashboard.from, dashboard.to)

    return (
      <StateScreen caption={range} period={period}>
        <Notice icon="tray" role="status" title={t('states.empty.title')}>
          {t('states.empty.text', { range })}
        </Notice>
      </StateScreen>
    )
  }

  const periodOptions = PERIODS.map((value) => ({ value, label: t(`period.${value}`) }))

  return (
    <PeriodNavigationContext>
      <PageMain>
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
      </PageMain>
    </PeriodNavigationContext>
  )
}
