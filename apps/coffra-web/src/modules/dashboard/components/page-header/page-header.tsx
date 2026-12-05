import { PrimaryAction } from '@lukasbriza/coffra-components'

import { Controls, HeaderRoot, Title, WideAction } from './page-header.styles'
import type { PageHeaderProps } from './page-header.types'

/** The head of the band: the name of the screen, its controls and, on a wide screen, its primary action. */
export const PageHeader = ({ title, actionLabel, children }: PageHeaderProps) => (
  <HeaderRoot>
    <Title>{title}</Title>
    <Controls>
      {children}
      <WideAction>
        <PrimaryAction>{actionLabel}</PrimaryAction>
      </WideAction>
    </Controls>
  </HeaderRoot>
)
