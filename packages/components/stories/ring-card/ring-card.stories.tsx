import type { Meta, StoryObj } from '@storybook/react-vite'

import { RingCard } from '../../src/index'

import { expenseCard, incomeCard, largeCard, longNameCard } from './fixtures'

const meta = {
  component: RingCard,
  title: 'RingCard',
  args: expenseCard,
  parameters: { surface: 'band' },
} satisfies Meta<typeof RingCard>

type Story = StoryObj<typeof meta>

/** Five categories and the rest. */
export const Expense: Story = {}

/** A single category fills the ring. */
export const Income: Story = { args: incomeCard }

export const Empty: Story = { args: { ...incomeCard, total: '0,00 Kč', chart: null } }

export const LongNames: Story = { args: longNameCard }

export const LargeNumbers: Story = { args: largeCard }

/** The two cards side by side, as on the dashboard. The grid is the app's. */
const pair: Story['render'] = () => (
  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 'var(--space-2)' }}>
    <RingCard {...expenseCard} />
    <RingCard {...incomeCard} />
  </div>
)

export const Pair1440: Story = { render: pair, globals: { viewport: { value: 'desktop' } } }

export const Pair1100: Story = { render: pair, globals: { viewport: { value: 'laptop' } } }

export const Pair390: Story = { render: pair, globals: { viewport: { value: 'phone' } } }

export default meta
