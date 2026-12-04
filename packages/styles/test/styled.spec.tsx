import { webTheme } from '@lukasbriza/coffra-theme'
import { renderToString } from 'react-dom/server'
import { describe, expect, expectTypeOf, it } from 'vitest'

import { amountText, compactDown, focusRing, narrowDown, styled } from '../src'

const { palette, shape, size, borderWidth, spacing } = webTheme

/** A component styled only from theme values and the mixins, with no cast. */
const Probe = styled('span')(({ theme }) => {
  expectTypeOf(theme.palette.band.bg).toEqualTypeOf<string>()
  expectTypeOf(theme.palette.chart.series1).toEqualTypeOf<string>()
  expectTypeOf(theme.palette.amount.positive).toEqualTypeOf<string>()
  expectTypeOf(theme.shape.lg).toEqualTypeOf<number>()
  expectTypeOf(theme.size.ring).toEqualTypeOf<number>()
  expectTypeOf(theme.borderWidth.line).toEqualTypeOf<number>()

  return {
    ...amountText(),
    padding: theme.spacing(2),
    borderRadius: theme.shape.lg,
    background: theme.palette.band.bg,
    color: theme.palette.amount.positive,
    width: theme.size.ring,
    borderBottom: `${theme.borderWidth.line}px solid ${theme.palette.chart.series1}`,
    '&:focus-within': focusRing(theme),
    [compactDown(theme)]: { width: theme.size.ringNarrow },
    [narrowDown(theme)]: { display: 'none' },
  }
})

describe('styled', () => {
  it('renders theme values and mixins into the CSS of the component', () => {
    const html = renderToString(<Probe>12 000,00 Kč</Probe>)

    expect(html).toContain('white-space:nowrap')
    expect(html).toContain('font-variant-numeric:tabular-nums')
    expect(html).toContain(`padding:${spacing(2)}`)
    expect(html).toContain(`border-radius:${shape.lg}px`)
    expect(html).toContain(`background:${palette.band.bg}`)
    expect(html).toContain(`color:${palette.amount.positive}`)
    expect(html).toContain(`width:${size.ring}px`)
    expect(html).toContain(`border-bottom:${borderWidth.line}px solid ${palette.chart.series1}`)
    expect(html).toContain(`:focus-within{outline:${borderWidth.focus}px solid ${palette.accent.primary}`)
    expect(html).toContain(`@media (max-width: 1024px){`)
    expect(html).toContain(`width:${size.ringNarrow}px`)
    expect(html).toContain(`@media (max-width: 600px){`)
    expect(html).toContain('12 000,00 Kč')
  })
})
