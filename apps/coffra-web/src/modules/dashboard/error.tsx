'use client'

import { Notice, NoticeButton } from '@lukasbriza/coffra-components'
import { useRouter } from 'next/navigation'
import { startTransition } from 'react'

import { useScopedI18n } from '@/i18n/client'

import { StateScreen } from './components/state-screen'

type ErrorPageProps = {
  error: Error & { digest?: string }
  reset: () => void
}

/**
 * The dashboard that could not be loaded: the header and a notice with a retry. It never shows the error: its message
 * can hold what the server answered, and the reader can do nothing with it.
 *
 * `reset` alone only renders the route again with the data it already failed on, so the retry asks the server for the
 * page first.
 */
export const ErrorPage = ({ reset }: ErrorPageProps) => {
  const t = useScopedI18n('dashboard')
  const router = useRouter()

  return (
    <StateScreen>
      <Notice
        action={
          <NoticeButton
            onClick={() => {
              startTransition(() => {
                router.refresh()
                reset()
              })
            }}
          >
            {t('states.failed.action')}
          </NoticeButton>
        }
        icon="warning"
        role="alert"
        title={t('states.failed.title')}
      >
        {t('states.failed.text')}
      </Notice>
    </StateScreen>
  )
}
