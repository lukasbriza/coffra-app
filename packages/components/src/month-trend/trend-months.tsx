'use client'

import { type KeyboardEvent, useEffect, useRef, useState } from 'react'

import { Amount } from '../amount'

import styles from './month-trend.module.css'
import type { MonthTrendMonth, MonthTrendNames } from './month-trend.types'

/** The month a key moves to from another one, before it is kept inside the trend. */
const KEY_TARGETS: Record<string, (index: number, last: number) => number> = {
  ArrowLeft: (index) => index - 1,
  ArrowRight: (index) => index + 1,
  Home: () => 0,
  End: (_, last) => last,
}

/**
 * One button per month laid over the plot, each holding the figures of its month. The pointer and the keyboard show the
 * same node a screen reader reads. The whole row is one stop of the Tab key; the arrows, Home and End move inside it,
 * and Escape hides the figures.
 */
export const TrendMonths = ({ months, names }: { months: readonly MonthTrendMonth[]; names: MonthTrendNames }) => {
  const buttons = useRef<(HTMLButtonElement | null)[]>([])
  const [shown, setShown] = useState<number>()
  // The month of the focus: what the figures go back to when the pointer leaves.
  const [held, setHeld] = useState<number>()
  const [stop, setStop] = useState(0)

  const last = months.length - 1
  // Another period can bring fewer months than the stop remembers.
  const tabStop = Math.min(stop, last)

  useEffect(() => {
    if (shown === undefined) return

    // On the document, so it also hides the figures the pointer alone has brought up.
    const dismiss = ({ key }: globalThis.KeyboardEvent) => {
      if (key !== 'Escape') return

      setShown(undefined)
      setHeld(undefined)
    }
    document.addEventListener('keydown', dismiss)

    return () => {
      document.removeEventListener('keydown', dismiss)
    }
  }, [shown])

  const hold = (index: number) => {
    setShown(index)
    setHeld(index)
    setStop(index)
  }

  const release = () => {
    setShown(undefined)
    setHeld(undefined)
  }

  const handleKeyDown = (event: KeyboardEvent, index: number) => {
    if (!Object.hasOwn(KEY_TARGETS, event.key)) return

    event.preventDefault()
    buttons.current[Math.min(Math.max(KEY_TARGETS[event.key](index, last), 0), last)]?.focus()
  }

  return (
    <div
      className={styles.months}
      onPointerLeave={() => {
        setShown(held)
      }}
    >
      {months.map(({ id, name, income, expense, net }, index) => (
        <button
          key={id}
          ref={(button) => {
            buttons.current[index] = button
          }}
          className={styles.zone}
          data-active={shown === index || undefined}
          tabIndex={index === tabStop ? 0 : -1}
          type="button"
          onBlur={release}
          onClick={(event) => {
            // Safari does not focus a clicked button, and without the focus nothing would hide the figures again.
            event.currentTarget.focus()
            hold(index)
          }}
          onFocus={() => {
            hold(index)
          }}
          onKeyDown={(event) => {
            handleKeyDown(event, index)
          }}
          onPointerEnter={() => {
            setShown(index)
          }}
        >
          {/* In the corner on the far side of the month, so the figures never leave the plot. */}
          <span className={styles.tooltip} data-side={index < months.length / 2 ? 'end' : 'start'}>
            <span className={styles.tooltipName}>{name}</span>{' '}
            <span className={styles.figure}>
              <span>{names.income}</span> <Amount surface="band">{income}</Amount>
            </span>{' '}
            <span className={styles.figure}>
              <span>{names.expense}</span> <Amount surface="band">{expense}</Amount>
            </span>{' '}
            <span className={styles.figure}>
              <span>{names.net}</span>{' '}
              <Amount surface="band" tone={net.tone}>
                {net.value}
              </Amount>
            </span>
          </span>
        </button>
      ))}
    </div>
  )
}
