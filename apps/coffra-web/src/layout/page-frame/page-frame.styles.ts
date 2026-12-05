'use client'

import { compactDown, narrowDown, styled } from '@lukasbriza/coffra-styles'

/**
 * The grid of every screen. The sidebar spans the full height beside the band and the content; on the compact layout
 * the top bar and the tab bar take rows of their own and extra height goes to the content.
 */
export const PageFrame = styled('div')(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: `${theme.size.sidebar}px minmax(0, 1fr)`,
  gridTemplateRows: 'auto 1fr',
  gridTemplateAreas: '"nav band" "nav content"',
  minHeight: '100vh',
  [compactDown(theme)]: {
    gridTemplateColumns: 'minmax(0, 1fr)',
    gridTemplateRows: 'auto auto 1fr auto',
    gridTemplateAreas: '"top" "band" "content" "tabs"',
  },
}))

/** The dark band at the top of a screen. */
export const BandRoot = styled('div')(({ theme }) => ({
  gridArea: 'band',
  display: 'flex',
  flexDirection: 'column',
  padding: theme.spacing(8, 10, 10),
  background: theme.palette.band.bg,
  color: theme.palette.band.text.primary,
  [compactDown(theme)]: { padding: theme.spacing(4, 6, 8) },
  [narrowDown(theme)]: { padding: theme.spacing(2, 4, 6) },
}))

/** The column of the band, centred and no wider than the content of the design. */
export const BandInner = styled('div')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(8),
  width: '100%',
  maxWidth: theme.size.content,
  margin: '0 auto',
  [narrowDown(theme)]: { gap: theme.spacing(4) },
}))

/** The light part of a screen below the band. */
export const ContentRoot = styled('main')(({ theme }) => ({
  gridArea: 'content',
  display: 'flex',
  flexDirection: 'column',
  padding: theme.spacing(8, 10, 12),
  [compactDown(theme)]: { padding: theme.spacing(6, 6, 8) },
  [narrowDown(theme)]: { padding: theme.spacing(4, 4, 8) },
}))

/** The column of the content, centred and no wider than the content of the design. */
export const ContentInner = styled('div')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  width: '100%',
  maxWidth: theme.size.content,
  margin: '0 auto',
}))
