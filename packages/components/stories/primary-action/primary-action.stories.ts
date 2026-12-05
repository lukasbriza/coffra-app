import type { Meta, StoryObj } from '@storybook/react-vite'

import { PrimaryAction } from '../../src/index'

const meta = {
  component: PrimaryAction,
  title: 'Primary action',
  args: { children: 'Přidat transakci' },
} satisfies Meta<typeof PrimaryAction>

type Story = StoryObj<typeof meta>

/** Disabled for now, and drawn like the default state: the design has no disabled look. */
export const Default: Story = {}

export const OnBand: Story = { parameters: { surface: 'band' } }

/** Narrow screen: a taller tap target with less padding. */
export const Phone: Story = { parameters: { surface: 'band' }, globals: { viewport: { value: 'phone' } } }

export default meta
