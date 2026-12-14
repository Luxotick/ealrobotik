'use client'

import { useEffect, useState } from 'react'
import type { HackathonLocale } from '@/lib/hackathon-locale'

const units = [
  { labels: { tr: 'Gün', en: 'Days' }, seconds: 86400 },
  { labels: { tr: 'Saat', en: 'Hours' }, seconds: 3600, limit: 24 },
  { labels: { tr: 'Dakika', en: 'Minutes' }, seconds: 60, limit: 60 },
  { labels: { tr: 'Saniye', en: 'Seconds' }, seconds: 1, limit: 60 },
]

// The segments run clockwise from a (top) to f (upper left), with g in the middle.
const segments = ['a', 'b', 'c', 'd', 'e', 'f', 'g']
const digitSegments: Record<string, string> = {
  0: 'abcdef',
  1: 'bc',
  2: 'abdeg',
  3: 'abcdg',
  4: 'bcfg',
  5: 'acdfg',
  6: 'acdefg',
  7: 'abc',
  8: 'abcdefg',
  9: 'abcdfg',
  '–': 'g',
}

function SevenSegmentDisplay({ value }: { value: string }) {
  return (
    <span className="clock-digits" aria-hidden="true">
      {Array.from(value, (digit, index) => (
        <span className="clock-digit" key={index}>
          {segments.map(segment => (
            <span
              className="clock-segment"
              key={segment}
              data-segment={segment}
              data-lit={digitSegments[digit].includes(segment) ? '' : undefined}
            />
          ))}
        </span>
      ))}
    </span>
  )
}

export function Countdown({ target, locale }: { target: number; locale: HackathonLocale }) {
  const [secondsLeft, setSecondsLeft] = useState<number | null>(null)

  useEffect(() => {
    const tick = () => {
      const remaining = Math.max(0, Math.ceil((target - Date.now()) / 1000))
      setSecondsLeft(remaining)
      if (remaining === 0) window.clearInterval(interval)
    }

    const interval = window.setInterval(tick, 1000)
    tick()

    return () => window.clearInterval(interval)
  }, [target])

  return (
    <div role="timer" aria-labelledby="countdown-title" aria-live="off">
      <dl className="hackathon-countdown-units">
        {units.map(({ labels, seconds, limit }) => {
          const totalInUnit = Math.floor((secondsLeft ?? 0) / seconds)
          const value = limit ? totalInUnit % limit : totalInUnit
          const digits = secondsLeft === null ? '––' : String(value).padStart(2, '0')

          return (
            <div key={seconds}>
              <dt>{labels[locale]}</dt>
              <dd>
                <span className="sr-only">{secondsLeft === null ? '–' : digits}</span>
                <SevenSegmentDisplay value={digits} />
              </dd>
            </div>
          )
        })}
      </dl>
    </div>
  )
}
