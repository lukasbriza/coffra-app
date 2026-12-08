'use client'

import { parsePeriod, PERIODS } from '@lukasbriza/coffra-logic'
import { useSearchParams } from 'next/navigation'

import { useScopedI18n } from '@/i18n/client'
import { PageBand, PageContent, PageMain } from '@/layout/page-frame'
import { PeriodNavigationContext } from '@/shared/context/period-navigation'

import { PageHeader } from '../page-header'
import { PeriodSwitch } from '../period-switch'

import styles from './state-screen.module.css'
import type { StateScreenProps } from './state-screen.types'

/**
 * The dashboard without its figures: the real header (title, period control, primary action) and, under it, a notice
 * or a skeleton. Every state that has no data to show is this screen, so they all keep the header and the navigation
 * where the reader expects them.
 *
 * Without `content` there is nothing below the band: the band takes the whole screen and its children stand in the
 * middle of it. With `content` (the skeleton) the screen is laid out as the one with data.
 *
 * The skeleton is hidden from assistive technology, so a busy screen says in words that it is loading.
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
  const fill = content === undefined

  return (
    <PeriodNavigationContext>
      <PageMain>
        {/* Outside the busy parts: a screen reader may hold back what changes inside one. */}
        {busy === true ? (
          <p className={styles.announcement} role="status">
            {t('states.loading')}
          </p>
        ) : null}
        <PageBand busy={busy} fill={fill}>
          <PageHeader actionLabel={navigation('addTransaction')} caption={caption} title={t('title')}>
            {controls}
            <PeriodSwitch label={t('controls.period')} options={options} value={selected} />
          </PageHeader>
          {fill ? <div className={styles.middle}>{children}</div> : children}
        </PageBand>
        {fill ? null : <PageContent busy={busy}>{content}</PageContent>}
      </PageMain>
    </PeriodNavigationContext>
  )
}
