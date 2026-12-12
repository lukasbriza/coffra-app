import type { Meta, StoryObj } from '@storybook/react-vite'

import { Icon, IconTile } from '../../src/index'

const meta = {
  component: IconTile,
  title: 'Icon tile',
  args: { children: <Icon name="overview" /> },
  argTypes: {
    shape: { control: 'inline-radio', options: ['square', 'round'] },
    tone: { control: 'inline-radio', options: ['sunken', 'band', 'accent', 'none'] },
    children: { control: false },
  },
} satisfies Meta<typeof IconTile>

type Story = StoryObj<typeof meta>

/** Square with rounded corners on a light surface. */
export const Square: Story = {}

export const Round: Story = { args: { shape: 'round' } }

/** The tile of the current navigation item. */
export const Current: Story = { args: { shape: 'round', tone: 'accent' } }

/** The tile of a navigation item that is not current: the room of a plate without one. */
export const WithoutPlate: Story = { args: { shape: 'round', tone: 'none' } }

export const OnBand: Story = { args: { tone: 'band' }, parameters: { surface: 'band' } }

export const PlusIcon: Story = { args: { children: <Icon name="plus" /> } }

export default meta
