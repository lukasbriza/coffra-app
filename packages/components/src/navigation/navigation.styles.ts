'use client'

import { compactDown, narrowDown, styled } from '@lukasbriza/coffra-styles'
import type { WebTheme } from '@lukasbriza/coffra-theme'

// The anchors are rendered by the app, so their container styles them.

/**
 * Styles every link of the navigation shares.
 *
 * @param theme - the theme to read the values from
 * @returns the styles of an item, current or not
 */
const itemStyles = ({ palette, shape, size, typography }: WebTheme) => ({
  display: 'flex',
  alignItems: 'center',
  minHeight: size.touch,
  borderRadius: shape.full,
  color: palette.text.secondary,
  textDecoration: 'none',
  "&[aria-current='page']": { color: palette.text.primary, fontWeight: typography.fontWeightBold },
})

/** The column of the wide layout, over the full height of the page grid (area `nav`). */
export const Sidebar = styled('aside')(({ theme }) => ({
  gridArea: 'nav',
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(8),
  minWidth: 0,
  padding: theme.spacing(8, 4, 6),
  background: theme.palette.background.paper,
  [compactDown(theme)]: { display: 'none' },
}))

/** The wordmark at the head of the sidebar. */
export const SidebarWordmark = styled('p')(({ theme }) => ({
  margin: 0,
  padding: theme.spacing(0, 3),
  ...theme.typography.title,
  fontWeight: theme.typography.fontWeightBold,
}))

/** One group of screens in the sidebar. */
export const SidebarGroup = styled('nav')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(1),
  '& > a': {
    ...itemStyles(theme),
    gap: theme.spacing(3),
    padding: theme.spacing(1, 3, 1, 1),
    ...theme.typography.label,
    fontWeight: theme.typography.fontWeightMedium,
    "&[aria-current='page']": {
      color: theme.palette.text.primary,
      fontWeight: theme.typography.fontWeightBold,
      background: theme.palette.accent.soft,
    },
  },
}))

/** The name of a group of screens. */
export const GroupLabel = styled('p')(({ theme }) => ({
  margin: 0,
  padding: theme.spacing(0, 3, 2),
  ...theme.typography.caption,
  color: theme.palette.text.secondary,
}))

/** The empty room later modules add their groups to; it keeps the account at the foot. */
export const SidebarRoom = styled('div')({ flex: 1 })

/** The signed-in user at the foot of the sidebar, on one line. */
export const AccountEmail = styled('p')(({ theme }) => ({
  margin: 0,
  padding: theme.spacing(0, 3, 2),
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  whiteSpace: 'nowrap',
  ...theme.typography.caption,
  color: theme.palette.text.secondary,
}))

/** The dark bar at the top of the compact layout (area `top`). */
export const TopBar = styled('header')(({ theme }) => ({
  display: 'none',
  [compactDown(theme)]: {
    gridArea: 'top',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: theme.spacing(4),
    position: 'sticky',
    top: 0,
    zIndex: 1,
    padding: theme.spacing(2, 6),
    background: theme.palette.band.bg,
    color: theme.palette.band.text.primary,
  },
  [narrowDown(theme)]: { padding: theme.spacing(1, 4) },
}))

/** The wordmark in the top bar, one step smaller than in the sidebar. */
export const TopBarWordmark = styled('p')(({ theme }) => ({
  margin: 0,
  ...theme.typography.figure,
  fontWeight: theme.typography.fontWeightBold,
}))

/** The bar of screens at the bottom of the compact layout (area `tabs`). */
export const TabBar = styled('nav')(({ theme }) => ({
  display: 'none',
  [compactDown(theme)]: {
    gridArea: 'tabs',
    display: 'flex',
    position: 'sticky',
    bottom: 0,
    zIndex: 1,
    padding: theme.spacing(2, 2, 3),
    background: theme.palette.background.paper,
  },
  '& > a': {
    ...itemStyles(theme),
    flex: 1,
    flexDirection: 'column',
    gap: theme.spacing(1),
    ...theme.typography.caption,
    fontWeight: theme.typography.fontWeightMedium,
  },
  // The icon tile of an item is flatter here than anywhere else.
  '& > a > span': { height: `calc(${theme.size.tile}px - ${theme.spacing(2)})` },
}))
