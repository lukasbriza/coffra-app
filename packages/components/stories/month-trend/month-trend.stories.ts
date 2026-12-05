import type { Meta, StoryObj } from '@storybook/react-vite'

import { MonthTrend } from '../../src/index'

import { largeNumbers, negativeNet, sixMonths, threeMonths, twelveMonths, zeroMonths } from './fixtures'

const meta = {
  component: MonthTrend,
  title: 'MonthTrend',
  args: sixMonths,
} satisfies Meta<typeof MonthTrend>

type Story = StoryObj<typeof meta>

/** Hover a month, or reach the chart with Tab and walk it with the arrows. */
export const SixMonths: Story = {}

export const ThreeMonths: Story = { args: threeMonths }

export const TwelveMonths: Story = { args: twelveMonths }

export const ZeroMonths: Story = { args: zeroMonths }

export const NegativeNet: Story = { args: negativeNet }

export const LargeNumbers: Story = { args: largeNumbers }

export const Wide1440: Story = { globals: { viewport: { value: 'desktop' } } }

export const Phone390: Story = { args: twelveMonths, globals: { viewport: { value: 'phone' } } }

export default meta
