import { getScopedI18n } from '@/i18n/server'
import { loadCurrentUser } from '@/lib/api'
import type { AsyncWebLayout } from '@/shared/types'

import { PageFrame } from '../page-frame'

import { AppNavigation } from './app-navigation'
import { SkipLink } from './skip-link'

/**
 * The frame of every screen of the web: the page grid, the skip link and the navigation with the signed-in user.
 *
 * @returns the frame around the screen
 */
export const AppFrame: AsyncWebLayout = async ({ children, params }) => {
  const [{ locale }, t, user] = await Promise.all([params, getScopedI18n('navigation'), loadCurrentUser()])

  return (
    <PageFrame>
      <SkipLink label={t('skip')} />
      <AppNavigation
        actionLabel={t('addTransaction')}
        email={user?.email}
        groupLabel={t('group')}
        label={t('label')}
        locale={locale}
        overviewLabel={t('overview')}
      >
        {children}
      </AppNavigation>
    </PageFrame>
  )
}
