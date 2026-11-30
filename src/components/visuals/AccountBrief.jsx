import {
  account,
  briefActions,
  briefChanges,
  briefFolds,
} from '../../data/landing.js'
import { useInView } from '../../hooks/useInView.js'
import HealthFan from './HealthFan.jsx'

function PaneTitle({ children }) {
  return (
    <p className="font-display text-2xl font-semibold tracking-tight md:max-lg:text-lg">
      {children}
    </p>
  )
}

function StandingPane() {
  const { name, plan, seats, health, renewal } = account

  return (
    <>
      <PaneTitle>{name}</PaneTitle>
      <p className="mt-1 text-ink-muted">
        {plan}, {seats} seats
      </p>
      <div className="mt-7 flex items-end gap-5 md:max-lg:gap-3">
        <HealthFan
          filled={health.filled}
          total={health.total}
          className="w-36 shrink-0 md:max-lg:w-26"
        />
        <p
          className="font-display text-3xl font-semibold whitespace-nowrap"
          aria-hidden="true"
        >
          {health.filled}
          <span className="text-lg text-ink-muted"> / {health.total}</span>
        </p>
      </div>
      <p className="mt-3 font-medium">{health.label}</p>
      <p className="mt-6 border-t border-iris-soft pt-4 text-ink-muted">
        Renews{' '}
        <span className="font-semibold text-aubergine">{renewal}</span>
      </p>
    </>
  )
}

function ChangesPane() {
  return (
    <>
      <PaneTitle>Recent changes</PaneTitle>
      <ol className="mt-6 space-y-5">
        {briefChanges.map(({ date, text }) => (
          <li key={text} className="grid grid-cols-[4rem_1fr] gap-x-3 md:max-lg:grid-cols-1">
            <span className="text-ink-muted tabular-nums">{date}</span>
            <span className="font-medium">{text}</span>
          </li>
        ))}
      </ol>
    </>
  )
}

function ActionsPane() {
  return (
    <>
      <PaneTitle>Suggested next steps</PaneTitle>
      <ul className="mt-6 space-y-5">
        {briefActions.map(({ text, owner }) => (
          <li key={text}>
            <p className="font-medium">{text}</p>
            <p className="mt-0.5 text-ink-muted">{owner}</p>
          </li>
        ))}
      </ul>
    </>
  )
}

const panes = [
  {
    Content: StandingPane,
    // A pale edge and a soft crease separate the white paper from the page.
    tone: 'bg-white inset-ring inset-ring-iris-soft md:bg-linear-to-r md:from-white md:from-85% md:to-iris-mist',
    // Follows the panel's text, which moves inward as the panel tilts.
    caption: 'md:pl-6 lg:pl-10 xl:pl-[2.9rem]',
    origin: 'right',
    open: -6,
    closed: -22,
  },
  {
    Content: ChangesPane,
    tone: 'bg-iris-mist',
    caption: 'md:pl-5 lg:pl-8',
    origin: 'center',
    open: 0,
    closed: 0,
  },
  {
    Content: ActionsPane,
    tone: 'bg-apricot-soft',
    caption: 'md:pl-5 lg:pl-8',
    origin: 'left',
    open: 6,
    closed: 22,
  },
]

/** The sample account brief: three paper panes, each with its own caption. */
export default function AccountBrief() {
  const [ref, inView] = useInView(0.15)

  return (
    <div ref={ref} className="grid gap-10 md:grid-cols-3 md:grid-rows-[auto_auto] md:gap-0">
      {panes.map(({ Content, tone, caption, origin, open, closed }, index) => {
        const { title, text } = briefFolds[index]

        return (
          <div key={title} className="md:row-span-2 md:grid md:grid-rows-subgrid">
            <div
              className={`p-6 sm:p-8 md:max-lg:p-5 ${tone} ${open === 0 ? '' : 'leaflet-pane'}`}
              style={{
                '--pane-angle': `${inView ? open : closed}deg`,
                '--pane-origin': origin,
              }}
            >
              <Content />
            </div>
            <div className={`pt-5 md:pt-8 md:pr-4 ${caption}`}>
              <h3 className="text-xl font-semibold">{title}</h3>
              <p className="mt-2 max-w-[38ch] leading-relaxed text-ink-muted">
                {text}
              </p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
