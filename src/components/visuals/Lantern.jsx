import { useId } from 'react'
import { lanternFacets } from './lanternGeometry.js'

/** The paper lantern. `cord` adds a long cord on wider screens. */
export default function Lantern({ cord = false, className = '' }) {
  const glowId = useId()

  return (
    <svg
      viewBox="0 0 400 600"
      className={`overflow-visible ${className}`}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={glowId}>
          <stop offset="0" stopColor="#FFB070" stopOpacity="0.5" />
          <stop offset="0.5" stopColor="#FFB070" stopOpacity="0.14" />
          <stop offset="1" stopColor="#FFB070" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="200" cy="285" r="330" fill={`url(#${glowId})`} />
      <path d="M200 8v36" stroke="#A58CF2" strokeWidth="2" />
      {cord && (
        <path
          d="M200-400V8"
          stroke="#A58CF2"
          strokeWidth="2"
          className="hidden md:block"
        />
      )}
      <path d="M148 44h52v16h-62Z" fill="#8468E8" />
      <path d="M200 44h52l10 16h-62Z" fill="#5234BA" />

      {lanternFacets.map(({ points, fill }) => (
        <polygon
          key={points}
          points={points}
          fill={fill}
          stroke={fill}
          strokeWidth="0.75"
          strokeLinejoin="round"
        />
      ))}

      <path d="M138 460h62v16h-52Z" fill="#8468E8" />
      <path d="M200 460h62l-10 16h-52Z" fill="#5234BA" />
      <path d="M186 476h14v92l-14-18Z" fill="#FFB070" />
      <path d="M200 476h14v74l-14 18Z" fill="#D97F45" />
    </svg>
  )
}
