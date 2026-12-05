import { compactDown, styled } from '@lukasbriza/coffra-styles'
import type { Decorator, Meta, StoryObj } from '@storybook/react-vite'

import { Navigation } from '../../src/index'
import type { NavigationLinkProps } from '../../src/index'

// The page grid belongs to the app; the story needs the same areas to place the parts of the navigation.
const Frame = styled('div')(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: `${theme.size.sidebar}px minmax(0, 1fr)`,
  gridTemplateAreas: '"nav content"',
  minHeight: '100vh',
  [compactDown(theme)]: {
    gridTemplateColumns: 'minmax(0, 1fr)',
    gridTemplateRows: 'auto 1fr auto',
    gridTemplateAreas: '"top" "content" "tabs"',
  },
}))

const Content = styled('main')(({ theme }) => ({
  gridArea: 'content',
  padding: theme.spacing(6),
}))

const renderLink = ({ children, ...link }: NavigationLinkProps) => <a {...link}>{children}</a>

const FrameDecorator: Decorator = (Story) => (
  <Frame>
    <Story />
  </Frame>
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
    children: <Content>Obsah obrazovky</Content>,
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
