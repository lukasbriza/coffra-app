import type { Meta, StoryObj } from '@storybook/react-vite'

import { Amount } from '../../src/index'

const meta = {
  component: Amount,
  title: 'Amount',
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
  parameters: { surface: 'band' },
}

export const NegativeOnBand: Story = {
  args: { children: '−12 400,00 Kč', tone: 'negative', surface: 'band' },
  parameters: { surface: 'band' },
}

/** The net at the head of a screen: the currency apart and smaller than the figure. */
export const Headline: Story = {
  args: { children: '+158 842,00', unit: 'Kč', tone: 'positive', surface: 'band' },
  parameters: { surface: 'band' },
}

export const HeadlineNegative: Story = {
  args: { children: '−12 400,00', unit: 'Kč', tone: 'negative', surface: 'band' },
  parameters: { surface: 'band' },
}

export default meta
