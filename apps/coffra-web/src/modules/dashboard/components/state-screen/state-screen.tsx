'use client'

import { parsePeriod, PERIODS } from '@lukasbriza/coffra-logic'
import { useSearchParams } from 'next/navigation'

import { useScopedI18n } from '@/i18n/client'
import { PageBand, PageContent } from '@/layout/page-frame'
import { PeriodNavigationContext } from '@/shared/context/period-navigation'

import { PageHeader } from '../page-header'
import { PeriodSwitch } from '../period-switch'

import type { StateScreenProps } from './state-screen.types'

/**
 * The dashboard without its figures: the real header (title, period control, primary action) and, under it, a notice
 * or a skeleton. Every state that has no data to show is this screen, so they all keep the header and the navigation
 * where the reader expects them.
 *
 * It reads its words on the client, because `loading.tsx` and `error.tsx` get no request from the server. Without a
 * `period` it takes the one in the URL.
 */
export const StateScreen = ({ period, caption = '', controls, busy, children, content }: StateScreenProps) => {
  const t = useScopedI18n('dashboard')
  const navigation = useScopedI18n('navigation')
  const searchParams = useSearchParams()
  // A repeated `period` is no period, as on the server.
  const periods = searchParams.getAll('period')
  const selected = period ?? parsePeriod(periods.length === 1 ? periods[0] : periods)
  const options = PERIODS.map((value) => ({ value, label: t(`period.${value}`) }))

  return (
    <PeriodNavigationContext>
      <PageBand busy={busy}>
        <PageHeader actionLabel={navigation('addTransaction')} caption={caption} title={t('title')}>
          {controls}
          <PeriodSwitch label={t('controls.period')} options={options} value={selected} />
        </PageHeader>
        {children}
      </PageBand>
      <PageContent busy={busy}>{content}</PageContent>
    </PeriodNavigationContext>
  )
}
