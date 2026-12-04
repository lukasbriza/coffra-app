import { styled } from '@lukasbriza/coffra-styles'
import type { Decorator } from '@storybook/react-vite'

const Band = styled('div')(({ theme }) => ({
  padding: theme.spacing(5),
  background: theme.palette.band.bg,
  color: theme.palette.band.text.primary,
}))

/**
 * Puts a story on the dark band, for components that sit on `band.bg` in the design.
 * A story opts in with `parameters: { surface: 'band' }`.
 */
export const BandDecorator: Decorator = (Story, { parameters }) =>
  parameters.surface === 'band' ? (
    <Band>
      <Story />
    </Band>
  ) : (
    <Story />
  )
