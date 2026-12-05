import type { PropsWithChildren } from 'react'

import { BandInner, BandRoot } from './page-frame.styles'

/** The band of a screen, placed in the page grid. */
export const PageBand = ({ children }: PropsWithChildren) => (
  <BandRoot>
    <BandInner>{children}</BandInner>
  </BandRoot>
)
