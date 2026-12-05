import { styled } from '@lukasbriza/coffra-styles'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { fn } from 'storybook/test'

import { SegmentedControl } from '../../src/index'
import type { SegmentedControlProps } from '../../src/index'

const currencies = [
  { value: 'CZK', label: 'CZK' },
  { value: 'EUR', label: 'EUR' },
]

const periods = [
  { value: '3m', label: '3 měsíce' },
  { value: '6m', label: '6 měsíců' },
  { value: '1y', label: '1 rok' },
]

// The row belongs to the page header of the app.
const Row = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(2),
}))

/** Holds the value of a story, so its segments can be switched. */
const Controlled = ({ value: initial, onChange: _, ...props }: SegmentedControlProps) => {
  const [value, setValue] = useState(initial)

  return <SegmentedControl {...props} value={value} onChange={setValue} />
}

const meta = {
  component: SegmentedControl,
  title: 'Segmented control',
  args: { label: 'Měna', options: currencies, value: 'CZK', onChange: fn() },
  argTypes: { onChange: { control: false } },
  parameters: { surface: 'band' },
  render: (args) => (
    <Row>
      <Controlled {...args} />
    </Row>
  ),
} satisfies Meta<typeof SegmentedControl>

type Story = StoryObj<typeof meta>

/** The currency switch: one segment per currency of the answer. */
export const Default: Story = {}

export const Period: Story = { args: { label: 'Období', options: periods, value: '6m' } }

/** With a single currency the control still says which currency the page is in. */
export const SingleSegment: Story = { args: { options: [{ value: 'CZK', label: 'CZK' }] } }

/** Narrow screen: both controls on one row, the period control takes the rest of it. */
export const PhoneRow: Story = {
  globals: { viewport: { value: 'phone' } },
  render: (args) => (
    <Row>
      <Controlled {...args} />
      <Controlled grow label="Období" options={periods} value="6m" onChange={args.onChange} />
    </Row>
  ),
}

export default meta
