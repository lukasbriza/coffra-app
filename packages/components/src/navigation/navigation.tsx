'use client'

import { Fragment } from 'react'

import { Icon } from '../icon'
import { IconTile } from '../icon-tile'
import { PrimaryAction } from '../primary-action'

import { WORDMARK } from './constants'
import {
  AccountEmail,
  GroupLabel,
  Sidebar,
  SidebarGroup,
  SidebarRoom,
  SidebarWordmark,
  TabBar,
  TopBar,
  TopBarWordmark,
} from './navigation.styles'
import type { NavigationProps } from './navigation.types'

/**
 * Every screen of the app, one step away, plus the signed-in user.
 *
 * It renders, in this order: the sidebar of the wide layout, the top bar of the compact one, the content of the screen
 * and the tab bar. The content sits between the bars so the Tab key reaches the tab bar after it. The parts place
 * themselves in the page grid of the app by the areas `nav`, `top` and `tabs`.
 *
 * @throws {Error} When `renderLink` is missing: the library knows no router, so it cannot render a link itself.
 */
export const Navigation = ({ label, groupLabel, items, actionLabel, email, renderLink, children }: NavigationProps) => {
  if (typeof renderLink !== 'function') {
    throw new TypeError('Navigation needs the renderLink prop')
  }

  const links = items.map((item) => (
    <Fragment key={item.id}>
      {renderLink({
        href: item.href,
        'aria-current': item.current ? 'page' : undefined,
        children: (
          <>
            <IconTile shape="round" tone={item.current ? 'accent' : 'none'}>
              <Icon name={item.icon} />
            </IconTile>
            {item.label}
          </>
        ),
      })}
    </Fragment>
  ))

  return (
    <>
      <Sidebar>
        <SidebarWordmark>{WORDMARK}</SidebarWordmark>
        <SidebarGroup aria-label={groupLabel}>
          <GroupLabel>{groupLabel}</GroupLabel>
          {links}
        </SidebarGroup>
        <SidebarRoom />
        {email === undefined ? null : <AccountEmail>{email}</AccountEmail>}
      </Sidebar>
      <TopBar>
        <TopBarWordmark>{WORDMARK}</TopBarWordmark>
        <PrimaryAction>{actionLabel}</PrimaryAction>
      </TopBar>
      {children}
      <TabBar aria-label={label}>{links}</TabBar>
    </>
  )
}
