import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { SegmentedControl } from './segmented-control'
import type { SegmentedControlProps } from './segmented-control.types'

const options = [
  { value: '3m', label: '3 měsíce' },
  { value: '6m', label: '6 měsíců' },
  { value: '1y', label: '1 rok' },
]

const renderControl = (props: Partial<SegmentedControlProps> = {}) => {
  const onChange = vi.fn<(value: string) => void>()

  render(<SegmentedControl label="Období" options={options} value="6m" onChange={onChange} {...props} />)

  return { onChange, user: userEvent.setup() }
}

const getSegment = (name: string) => screen.getByRole('button', { name })

const getPressed = () => screen.queryAllByRole('button', { pressed: true }).map((button) => button.textContent)

describe('SegmentedControl', () => {
  it('is a group named by its label', () => {
    renderControl()

    expect(screen.getByRole('group', { name: 'Období' })).toBeInTheDocument()
  })

  it.each([
    [true, true],
    [false, false],
  ])('marks the group that grows on a narrow screen (grow: %s)', (grow, marked) => {
    renderControl({ grow })

    expect(Object.hasOwn(screen.getByRole('group').dataset, 'grow')).toBe(marked)
  })

  it('takes an extra class', () => {
    renderControl({ className: 'extra' })

    expect(screen.getByRole('group')).toHaveClass('extra')
  })

  it('has one button per option, none of which submits a form', () => {
    renderControl()

    const buttons = screen.getAllByRole('button')

    expect(buttons.map((button) => button.textContent)).toEqual(['3 měsíce', '6 měsíců', '1 rok'])
    for (const button of buttons) {
      expect(button).toHaveAttribute('type', 'button')
    }
  })

  it.each([
    ['3m', ['3 měsíce']],
    ['6m', ['6 měsíců']],
    ['1y', ['1 rok']],
    ['2y', []],
  ])('presses only the segment of the value "%s"', (value, pressed) => {
    renderControl({ value })

    expect(getPressed()).toEqual(pressed)
  })

  it('keeps a single segment, pressed', () => {
    renderControl({ options: [{ value: 'CZK', label: 'CZK' }], value: 'CZK' })

    expect(getPressed()).toEqual(['CZK'])
  })

  it('reports a click on another segment and waits for the new value', async () => {
    const { onChange, user } = renderControl()

    await user.click(getSegment('1 rok'))

    expect(onChange).toHaveBeenCalledExactlyOnceWith('1y')
    expect(getPressed()).toEqual(['6 měsíců'])
  })

  it('reports nothing for a click on the selected segment', async () => {
    const { onChange, user } = renderControl()

    await user.click(getSegment('6 měsíců'))

    expect(onChange).not.toHaveBeenCalled()
  })

  it('reaches every segment with the Tab key, in order', async () => {
    const { user } = renderControl()

    await user.tab()
    expect(getSegment('3 měsíce')).toHaveFocus()
    await user.tab()
    expect(getSegment('6 měsíců')).toHaveFocus()
    await user.tab()
    expect(getSegment('1 rok')).toHaveFocus()
  })

  it.each([
    ['Enter', '{Enter}'],
    ['Space', ' '],
  ])('chooses the focused segment with %s', async (_, key) => {
    const { onChange, user } = renderControl()

    await user.tab()
    await user.keyboard(key)

    expect(onChange).toHaveBeenCalledExactlyOnceWith('3m')
  })
})
