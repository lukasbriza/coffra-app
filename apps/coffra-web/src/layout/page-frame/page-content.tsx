import type { PropsWithChildren } from 'react'

import { ContentInner, ContentRoot } from './page-frame.styles'

/** The main content of a screen, placed in the page grid below the band. */
export const PageContent = ({ children }: PropsWithChildren) => (
  <ContentRoot>
    <ContentInner>{children}</ContentInner>
  </ContentRoot>
)
