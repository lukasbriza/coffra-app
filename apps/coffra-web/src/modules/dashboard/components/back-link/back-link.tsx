import { NoticeLink } from '@lukasbriza/coffra-components'
import Link from 'next/link'

import type { BackLinkProps } from './back-link.types'

/** The way back of a notice, rendered with the router of the app. */
export const BackLink = ({ href, children }: BackLinkProps) => (
  <NoticeLink
    href={href}
    renderLink={({ href: target, className, children: text }) => (
      <Link className={className} href={target}>
        {text}
      </Link>
    )}
  >
    {children}
  </NoticeLink>
)
