import { collageResult, collageSignals } from '../../data/landing.js'
import Lantern from './Lantern.jsx'

const LIGHT = '#FFB070'
const SHADE = '#C9825F'

// These match the card height (h-24) and gap (gap-4) on wider screens.
// The rays use h-108, the total height of the four cards and their gaps.
const CARD = 96
const GAP = 16
const FAN_HEIGHT = collageSignals.length * (CARD + GAP) - GAP

/** Horizontal light: one folded ray for each signal card, meeting at a point. */
function RayFan({ className }) {
  const middle = FAN_HEIGHT / 2

  return (
    <svg
      viewBox={`0 0 100 ${FAN_HEIGHT}`}
      preserveAspectRatio="none"
      className={className}
      aria-hidden="true"
    >
      {collageSignals.map(({ source }, index) => {
        const top = index * (CARD + GAP)
        return (
          <g key={source}>
            <path d={`M0 ${middle} 100 ${top}v${CARD}Z`} fill={SHADE} />
            <path d={`M0 ${middle} 100 ${top}v${CARD / 2}Z`} fill={LIGHT} />
          </g>
        )
      })}
    </svg>
  )
}

/** Vertical light for smaller screens, pleated to match the strip behind the cards. */
function PleatFan({ className }) {
  return (
    <svg
      viewBox="0 0 4 1"
      preserveAspectRatio="none"
      className={`block h-16 w-full ${className}`}
      aria-hidden="true"
    >
      {[LIGHT, SHADE, LIGHT, SHADE].map((fill, index) => (
        <path key={index} d={`M2 0 ${index} 1h1Z`} fill={fill} />
      ))}
    </svg>
  )
}

const pleatStrip = {
  '--pleats': `linear-gradient(90deg, ${LIGHT} 25%, ${SHADE} 25% 50%, ${LIGHT} 50% 75%, ${SHADE} 75%)`,
}

export default function LightCollage() {
  return (
    <div className="grid items-center md:grid-cols-[9rem_1fr_18rem] xl:grid-cols-[11rem_1fr_18rem_7rem_18rem]">
      <Lantern className="relative z-10 mx-auto w-32 md:w-full" />
      <PleatFan className="-mt-3 md:hidden" />

      {/* Starts behind the lantern, so the light appears to come from inside. */}
      <RayFan className="hidden h-108 w-[calc(100%+4.5rem)] -translate-x-18 md:block xl:w-[calc(100%+5.5rem)] xl:-translate-x-22" />

      <ul
        className="grid gap-3 bg-(image:--pleats) p-3 md:gap-4 md:bg-none md:p-0"
        style={pleatStrip}
      >
        {collageSignals.map(({ source, text }) => (
          <li
            key={source}
            className="flex flex-col justify-center bg-lilac px-5 py-4 text-aubergine md:h-24 md:py-0"
          >
            <p className="text-sm text-ink-muted">{source}</p>
            <p className="mt-0.5 font-semibold">{text}</p>
          </li>
        ))}
      </ul>

      <PleatFan className="-scale-y-100 md:col-start-3 xl:hidden" />
      <RayFan className="hidden h-108 w-full -scale-x-100 xl:block" />

      <div className="bg-iris p-6 text-white md:col-span-2 md:col-start-2 xl:col-span-1 xl:col-start-5 xl:p-8">
        <p className="font-medium">Suggested next step</p>
        <p className="mt-3 font-display text-3xl leading-tight font-semibold tracking-tight">
          {collageResult.title}
        </p>
        <p className="mt-4 leading-relaxed">{collageResult.text}</p>
      </div>
    </div>
  )
}
