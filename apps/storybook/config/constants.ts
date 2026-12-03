import type { ViewportMap } from 'storybook/viewport'

/** The widths the design is checked at. */
export const DESIGN_VIEWPORTS: ViewportMap = {
  phone: { name: '390', styles: { width: '390px', height: '844px' }, type: 'mobile' },
  tablet: { name: '768', styles: { width: '768px', height: '1024px' }, type: 'tablet' },
  laptop: { name: '1100', styles: { width: '1100px', height: '800px' }, type: 'desktop' },
  desktop: { name: '1440', styles: { width: '1440px', height: '900px' }, type: 'desktop' },
}
