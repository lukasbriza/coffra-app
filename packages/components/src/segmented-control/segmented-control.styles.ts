'use client'

import { narrowDown, shouldForwardProp, styled } from '@lukasbriza/coffra-styles'

/**
 * Style props of {@link SegmentedTrack}.
 *
 * @property grow - whether the control takes the rest of its row on a narrow screen
 */
type SegmentedTrackProps = {
  grow: boolean
}

/** The track the segments sit on. It belongs to the dark band. */
export const SegmentedTrack = styled('div', {
  shouldForwardProp: shouldForwardProp({ forbiddenProps: ['grow'] }),
})<SegmentedTrackProps>(({ theme, grow }) => ({
  display: 'flex',
  gap: theme.spacing(1),
  padding: theme.spacing(1),
  borderRadius: theme.shape.full,
  background: theme.palette.band.track,
  ...(grow && { [narrowDown(theme)]: { flex: 1, '& > button': { flex: 1 } } }),
}))

/**
 * One segment. With the padding of the track it is `size.control` high, and `size.touch` on a narrow screen. The
 * selected one follows `aria-pressed`, so what is seen and what is announced cannot differ.
 */
export const Segment = styled('button')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  minHeight: `calc(${theme.size.control}px - ${theme.spacing(2)})`,
  padding: theme.spacing(0, 4),
  border: 0,
  borderRadius: theme.shape.full,
  background: 'transparent',
  color: theme.palette.band.text.secondary,
  ...theme.typography.label,
  fontWeight: theme.typography.fontWeightSemibold,
  whiteSpace: 'nowrap',
  cursor: 'pointer',
  "&[aria-pressed='true']": {
    background: theme.palette.band.selected,
    color: theme.palette.band.text.onSelected,
  },
  [narrowDown(theme)]: {
    minHeight: `calc(${theme.size.touch}px - ${theme.spacing(2)})`,
    padding: theme.spacing(0, 3),
  },
}))
