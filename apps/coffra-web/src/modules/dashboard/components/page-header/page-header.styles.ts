'use client'

import { compactDown, narrowDown, styled } from '@lukasbriza/coffra-styles'
import { visuallyHidden } from '@mui/utils'

/** The row at the head of the band: the title on the left, the controls on the right. */
export const HeaderRoot = styled('header')(({ theme }) => ({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: theme.spacing(4, 6),
}))

/** The title of the screen. A narrow screen has no room for it, so there only assistive technology reads it. */
export const Title = styled('h1')(({ theme }) => ({
  margin: 0,
  ...theme.typography.title,
  fontWeight: theme.typography.fontWeightBold,
  [narrowDown(theme)]: visuallyHidden,
}))

/** The controls of the screen. On a narrow screen they take the whole row; what does not fit wraps below. */
export const Controls = styled('div')(({ theme }) => ({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  gap: theme.spacing(3),
  [narrowDown(theme)]: { width: '100%', gap: theme.spacing(2) },
}))

/** The primary action of the wide layout; the compact one has it in the top bar. */
export const WideAction = styled('div')(({ theme }) => ({
  display: 'flex',
  [compactDown(theme)]: { display: 'none' },
}))
