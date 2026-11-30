const PLEATS = 24
const FOLD_LINE = 0.4

/** A folded paper trim that joins one full-width colour area to the next. */
export default function PleatEdge() {
  return (
    <svg
      viewBox={`0 0 ${PLEATS * 2} 1`}
      preserveAspectRatio="none"
      className="relative -mt-px block h-6 w-full md:h-11"
      aria-hidden="true"
    >
      {Array.from({ length: PLEATS }, (_, index) => {
        const x = index * 2
        return (
          <g key={x}>
            <path
              d={`M${x} 0h2V${FOLD_LINE}L${x + 1} 1 ${x} ${FOLD_LINE}Z`}
              className="fill-iris-deep"
            />
            <path
              d={`M${x} 0h1V1L${x} ${FOLD_LINE}Z`}
              className="fill-iris"
            />
          </g>
        )
      })}
    </svg>
  )
}
