const SIZE = 100
const INNER = 34
const OUTER = 94
const GAP = 0.018

function pointAt(angle, radius) {
  const x = SIZE - Math.cos(angle) * radius
  const y = SIZE - Math.sin(angle) * radius
  return `${x.toFixed(2)} ${y.toFixed(2)}`
}

/** Account health as a folded paper fan, with one pleat for each point. */
export default function HealthFan({ filled, total, className = '' }) {
  const step = Math.PI / total

  return (
    <svg
      viewBox="0 0 200 104"
      className={className}
      role="img"
      aria-label={`Account health: ${filled} out of ${total}`}
    >
      {Array.from({ length: total }, (_, index) => {
        const start = index * step + GAP
        const end = (index + 1) * step - GAP
        return (
          <path
            key={index}
            d={`M${pointAt(start, INNER)}L${pointAt(start, OUTER)}L${pointAt(end, OUTER)}L${pointAt(end, INNER)}Z`}
            className={index < filled ? 'fill-iris' : 'fill-iris-soft'}
          />
        )
      })}
    </svg>
  )
}
