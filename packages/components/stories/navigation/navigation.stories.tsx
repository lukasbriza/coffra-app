import type { Decorator, Meta, StoryObj } from '@storybook/react-vite'

import { Navigation } from '../../src/index'
import type { NavigationLinkProps } from '../../src/index'

import styles from './navigation.stories.module.css'

const renderLink = ({ children, ...link }: NavigationLinkProps) => <a {...link}>{children}</a>

const FrameDecorator: Decorator = (Story) => (
  <div className={styles.frame}>
    <Story />
  </div>
)

const meta = {
  component: Navigation,
  title: 'Navigation',
  args: {
    label: 'Hlavní navigace',
    groupLabel: 'Peníze',
    items: [{ id: 'overview', href: '#', label: 'Přehled', icon: 'overview', current: true }],
    actionLabel: 'Přidat transakci',
    email: 'dev@coffra.local',
    renderLink,
    children: <main className={styles.content}>Obsah obrazovky</main>,
  },
  argTypes: {
    renderLink: { control: false },
    children: { control: false },
  },
  decorators: [FrameDecorator],
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof Navigation>

type Story = StoryObj<typeof meta>

/** Wide screen: the sidebar with the current item. */
export const Wide: Story = { globals: { viewport: { value: 'desktop' } } }

export const Laptop: Story = { globals: { viewport: { value: 'laptop' } } }

/** Narrow screen: the top bar with the primary action and the tab bar. */
export const Phone: Story = { globals: { viewport: { value: 'phone' } } }

/** More than the current screen: the other items have no plate and no pill. */
export const SeveralItems: Story = {
  args: {
    items: [
      { id: 'overview', href: '#', label: 'Přehled', icon: 'overview', current: true },
      { id: 'second', href: '#', label: 'Transakce', icon: 'plus', current: false },
    ],
  },
}

/** The user could not be loaded. */
export const WithoutEmail: Story = { render: ({ email: _, ...args }) => <Navigation {...args} /> }

export const LongEmail: Story = { args: { email: 'jmeno.prijmeni.s.dlouhou.adresou@priklad.coffra.local' } }

export default meta
