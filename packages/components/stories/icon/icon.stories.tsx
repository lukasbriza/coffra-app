import type { Meta, StoryObj } from '@storybook/react-vite'

import { ICON_PATHS } from '../../src/icon/constants'
import { Icon, IconTile } from '../../src/index'
import type { IconName } from '../../src/index'

import styles from './icon.stories.module.css'

/** Every icon of the design: a new one in `ICON_PATHS` shows up in the gallery by itself. */
const ICON_NAMES = Object.keys(ICON_PATHS) as IconName[]

const meta = {
  component: Icon,
  title: 'Icon',
  args: { name: 'overview' },
  argTypes: {
    name: { control: 'select', options: ICON_NAMES },
  },
} satisfies Meta<typeof Icon>

type Story = StoryObj<typeof meta>

/** One icon: drawn as a stroke in a 24 × 24 box and hidden from assistive technology. */
export const Default: Story = {}

/** All the icons of the design, each on its tile, with its name. */
export const Gallery: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <ul className={styles.gallery}>
      {ICON_NAMES.map((name) => (
        <li key={name} className={styles.item}>
          <IconTile>
            <Icon name={name} />
          </IconTile>
          <span className={styles.name}>{name}</span>
        </li>
      ))}
    </ul>
  ),
}

export default meta
