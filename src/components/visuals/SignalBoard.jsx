import { useState } from 'react'
import {
  account,
  signalLanes,
  signalSummary,
  signalWeeks,
} from '../../data/landing.js'

const CHART = { min: 50, max: 70 }
const DEFAULT_WEEK = 4

// Positions are percentages, so the line and event lanes share the same columns.
const points = signalWeeks.map(({ seats }, index) => ({
  x: ((index + 0.5) / signalWeeks.length) * 100,
  y: ((CHART.max - seats) / (CHART.max - CHART.min)) * 100,
}))
const linePoints = points.map(({ x, y }) => `${x},${y}`).join(' ')

const markerTones = {
  update: 'rounded-full bg-iris',
  attention: 'rotate-45 bg-apricot-ink',
}

function Marker({ tone }) {
  return (
    <span
      className={`block size-3 shrink-0 ${markerTones[tone]}`}
      aria-hidden="true"
    />
  )
}

function UsageChart({ selected }) {
  const point = points[selected]

  return (
    <div className="relative h-32" aria-hidden="true">
      {/* Reaches across the gap below, to join the highlight in the event lanes. */}
      <span
        className="absolute top-0 -bottom-5 bg-iris-mist"
        style={{
          left: `${(selected / signalWeeks.length) * 100}%`,
          width: `${100 / signalWeeks.length}%`,
        }}
      />
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="absolute inset-0 size-full overflow-visible"
      >
        {[0, 50, 100].map((y) => (
          <path
            key={y}
            d={`M0 ${y}H100`}
            className="stroke-iris-soft"
            vectorEffect="non-scaling-stroke"
          />
        ))}
        <polyline
          points={linePoints}
          fill="none"
          className="stroke-iris"
          strokeWidth="2"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <span
        className="absolute size-3 -translate-1/2 rounded-full bg-iris ring-2 ring-white"
        style={{ left: `${point.x}%`, top: `${point.y}%` }}
      />
    </div>
  )
}

function EventLane({ lane, selected }) {
  return (
    <div className="col-span-2 grid grid-cols-subgrid border-t border-iris-soft">
      <span className="py-3 text-xs text-ink-muted sm:text-sm">{lane}</span>
      <div className="grid grid-cols-6">
        {signalWeeks.map(({ label, events }, index) => (
          <span
            key={label}
            className={`grid place-items-center ${index === selected ? 'bg-iris-mist' : ''}`}
          >
            {events
              .filter((event) => event.lane === lane)
              .map(({ text, tone }) => (
                <Marker key={text} tone={tone} />
              ))}
          </span>
        ))}
      </div>
    </div>
  )
}

/** An interactive sample dashboard. Usage and event lanes share the same weeks. */
export default function SignalBoard() {
  const [selected, setSelected] = useState(DEFAULT_WEEK)
  const week = signalWeeks[selected]

  return (
    <>
      <div className="px-3 pt-2 pb-4 pr-12 text-white sm:px-0 sm:pt-0 sm:pr-20 sm:pb-5">
        <p className="font-display text-xl font-semibold">{account.name}</p>
        <p className="text-sm">Account signals, sample data</p>
      </div>

      <div className="bg-white px-3 py-5 sm:p-7">
        <p className="font-display text-xl font-semibold">{signalSummary.title}</p>
        <p className="mt-1 text-ink-muted">{signalSummary.text}</p>
        <p className="mt-6 text-sm text-ink-muted">
          Active seats each week (scale: {CHART.min}–{CHART.max})
        </p>

        <div className="mt-5 grid grid-cols-[3rem_1fr] sm:grid-cols-[5.5rem_1fr]">
          <div
            className="-my-[0.5em] flex h-[calc(8rem+1em)] flex-col justify-between text-sm leading-none text-ink-muted tabular-nums"
            aria-hidden="true"
          >
            <span>{CHART.max}</span>
            <span>{(CHART.max + CHART.min) / 2}</span>
            <span>{CHART.min}</span>
          </div>
          <UsageChart selected={selected} />

          <div className="col-span-2 mt-5 grid grid-cols-subgrid" aria-hidden="true">
            {signalLanes.map((lane) => (
              <EventLane key={lane} lane={lane} selected={selected} />
            ))}
          </div>

          <div
            className="col-start-2 grid grid-cols-6"
            role="group"
            aria-label="Choose a week"
          >
            {signalWeeks.map(({ label }, index) => (
              <button
                key={label}
                type="button"
                aria-pressed={index === selected}
                onClick={() => setSelected(index)}
                className="min-h-12 cursor-pointer px-0.5 text-xs leading-tight transition-colors hover:bg-iris-mist focus-visible:z-10 aria-pressed:bg-iris aria-pressed:font-semibold aria-pressed:text-white sm:text-sm"
              >
                {/* Month and day sit on separate lines on small screens. */}
                {label.split(' ').map((part) => (
                  <span key={part} className="block sm:inline">
                    {part}{' '}
                  </span>
                ))}
              </button>
            ))}
          </div>
        </div>

        <div
          className="mt-6 min-h-40 bg-lilac p-4 sm:min-h-28 sm:p-5"
          aria-live="polite"
        >
          <p className="font-semibold">
            Week of {week.label}: {week.seats} of {account.seats} seats active
          </p>
          {week.events.length > 0 ? (
            <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
              {week.events.map(({ text, tone }) => (
                <li key={text} className="flex items-center gap-2.5">
                  <Marker tone={tone} />
                  {text}
                  {tone === 'attention' && (
                    <span className="sr-only">, may need attention</span>
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 text-ink-muted">No other events this week.</p>
          )}
        </div>

        <ul
          className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-muted"
          aria-hidden="true"
        >
          <li className="flex items-center gap-2.5">
            <Marker tone="update" /> Update
          </li>
          <li className="flex items-center gap-2.5">
            <Marker tone="attention" /> May need attention
          </li>
        </ul>
      </div>
    </>
  )
}
