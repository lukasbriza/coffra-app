import '@fontsource/urbanist/400.css'
import '@fontsource/urbanist/500.css'
import '@fontsource/urbanist/600.css'
import '@fontsource/urbanist/700.css'

import { ThemeProvider, webTheme } from '@lukasbriza/coffra-theme'
import type { Decorator, Preview } from '@storybook/react-vite'

import { BandDecorator } from './band-decorator.js'
import { DESIGN_VIEWPORTS } from './constants.js'

const ThemeDecorator: Decorator = (Story) => (
  <ThemeProvider>
    <Story />
  </ThemeProvider>
)

const preview: Preview = {
  // The first decorator is the innermost one: the band renders inside the theme.
  decorators: [BandDecorator, ThemeDecorator],
  initialGlobals: {
    backgrounds: { value: 'page' },
  },
  parameters: {
    backgrounds: {
      options: {
        page: { name: 'bg.page', value: webTheme.palette.background.default },
        band: { name: 'band.bg', value: webTheme.palette.band.bg },
      },
    },
    viewport: {
      options: DESIGN_VIEWPORTS,
    },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/,
      },
    },
    options: {
      storySort: {
        method: 'alphabetical',
        order: ['*', ['Docs', 'Overview', '*']],
      },
    },
  },
}

export default preview
