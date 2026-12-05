import { ContentInner, ContentRoot } from './page-frame.styles'
import type { PagePartProps } from './page-frame.types'

/** The main content of a screen, placed in the page grid below the band. */
export const PageContent = ({ children, busy }: PagePartProps) => (
  <ContentRoot aria-busy={busy}>
    <ContentInner>{children}</ContentInner>
  </ContentRoot>
)
