import { BandInner, BandRoot } from './page-frame.styles'
import type { PagePartProps } from './page-frame.types'

/** The band of a screen, placed in the page grid. */
export const PageBand = ({ children, busy }: PagePartProps) => (
  <BandRoot aria-busy={busy}>
    <BandInner>{children}</BandInner>
  </BandRoot>
)
