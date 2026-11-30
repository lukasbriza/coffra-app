import { styled } from '@lukasbriza/coffra-styles'
import type { Decorator, Meta, StoryObj } from '@storybook/react-vite'

import { Amount } from '../../src/index'

/** The dark band a signed amount sits on in the design. */
const Band = styled('div')(({ theme }) => ({
  padding: theme.spacing(5),
  background: theme.palette.band.bg,
  color: theme.palette.band.text.primary,
}))

const onBand: Decorator = (Story) => (
  <Band>
    <Story />
  </Band>
)

const meta = {
  component: Amount,
  title: 'Components/Amount',
  args: { children: '312 000,00 Kč' },
  argTypes: {
    tone: { control: 'inline-radio', options: ['plain', 'positive', 'negative'] },
    surface: { control: 'inline-radio', options: ['light', 'band'] },
  },
} satisfies Meta<typeof Amount>

type Story = StoryObj<typeof meta>

/** Income or expense: no sign and no colour of its own. */
export const Plain: Story = {}

/** Net amount of the design brief: more earned than spent. */
export const Positive: Story = { args: { children: '+158 842,00 Kč', tone: 'positive' } }

export const Negative: Story = { args: { children: '−12 400,00 Kč', tone: 'negative' } }

export const PositiveOnBand: Story = {
  args: { children: '+158 842,00 Kč', tone: 'positive', surface: 'band' },
  decorators: [onBand],
}

export const NegativeOnBand: Story = {
  args: { children: '−12 400,00 Kč', tone: 'negative', surface: 'band' },
  decorators: [onBand],
}

export default meta
