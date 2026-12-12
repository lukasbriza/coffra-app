import type { ReactNode } from 'react'

import type { IconName } from '../icon'

/**
 * How a notice is announced.
 *
 * - `status` — polite: something is as it is, nothing went wrong (an empty window).
 * - `alert` — assertive: something went wrong and the screen cannot show what it was for.
 */
export type NoticeRole = 'status' | 'alert'

/**
 * Props of {@link Notice}.
 *
 * @property icon - the icon on the tile of the notice
 * @property title - what happened, in a few words
 * @property role - how the notice is announced
 * @property children - the explanation, translated by the app
 * @property action - what the reader can do about it, a {@link NoticeButton} or a {@link NoticeLink}
 * @property className - extra class, merged after the base one
 */
export type NoticeProps = {
  icon: IconName
  title: string
  role: NoticeRole
  children: string
  action?: ReactNode
  className?: string
}

/**
 * Props of {@link NoticeButton}.
 *
 * @property children - the verb of the action, translated by the app
 * @property onClick - what the button does
 */
export type NoticeButtonProps = {
  children: string
  onClick: () => void
}

/**
 * What the app gets to render the anchor of a {@link NoticeLink}. All of it has to end up on the anchor.
 *
 * @property href - where the link leads
 * @property className - the look of the link
 * @property children - the text of the link
 */
export type NoticeLinkRenderProps = {
  href: string
  className: string
  children: string
}

/**
 * Props of {@link NoticeLink}.
 *
 * @property href - where the link leads
 * @property children - the text of the link, translated by the app
 * @property renderLink - renders one anchor with the router of the app
 */
export type NoticeLinkProps = {
  href: string
  children: string
  renderLink: (link: NoticeLinkRenderProps) => ReactNode
}
