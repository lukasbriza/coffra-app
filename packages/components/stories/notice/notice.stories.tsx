import type { Meta, StoryObj } from '@storybook/react-vite'

import { Notice, NoticeButton, NoticeLink } from '../../src/index'

const meta = {
  component: Notice,
  title: 'Notice',
  args: {
    icon: 'tray',
    role: 'status',
    title: 'Žádné příjmy ani výdaje',
    children:
      'V období 1. 6. – 30. 11. 2026 nic nepřibylo. Převody mezi účty a počáteční zůstatky se do přehledu nepočítají.',
  },
  argTypes: { action: { control: false } },
  parameters: { surface: 'band' },
} satisfies Meta<typeof Notice>

type Story = StoryObj<typeof meta>

export const Empty: Story = {}

export const SessionExpired: Story = {
  args: {
    icon: 'lock',
    role: 'alert',
    title: 'Přihlášení vypršelo',
    children: 'Přehled se bez přihlášení nedá načíst.',
    action: (
      <NoticeLink
        href="#"
        renderLink={({ href, className, children }) => (
          <a className={className} href={href}>
            {children}
          </a>
        )}
      >
        Zpět na úvod
      </NoticeLink>
    ),
  },
}

export const Failed: Story = {
  args: {
    icon: 'warning',
    role: 'alert',
    title: 'Přehled se nepodařilo načíst',
    children: 'Zkus to znovu. Když to nepomůže, zkus to za chvíli.',
    action: (
      <NoticeButton
        onClick={() => {
          // The story only shows the look of the button.
        }}
      >
        Zkusit znovu
      </NoticeButton>
    ),
  },
}

export const Tablet: Story = { ...Failed, globals: { viewport: { value: 'tablet' } } }

export const Phone: Story = { ...SessionExpired, globals: { viewport: { value: 'phone' } } }

export default meta
