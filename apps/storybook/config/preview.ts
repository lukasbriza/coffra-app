import '@fontsource/urbanist/400.css'
import '@fontsource/urbanist/500.css'
import '@fontsource/urbanist/600.css'
import '@fontsource/urbanist/700.css'
import '@lukasbriza/coffra-theme/theme.css'
import '@lukasbriza/coffra-theme/base.css'

import { color } from '@lukasbriza/coffra-tokens'
import type { Preview } from '@storybook/react-vite'

import { BandDecorator } from './band-decorator.js'
import { DESIGN_VIEWPORTS } from './constants.js'

const preview: Preview = {
  decorators: [BandDecorator],
  initialGlobals: {
    backgrounds: { value: 'page' },
  },
  parameters: {
    backgrounds: {
      options: {
        page: { name: 'bg.page', value: color.bg.page },
        band: { name: 'band.bg', value: color.band.bg },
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
