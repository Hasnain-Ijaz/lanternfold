/** A panel with one folded corner. `foldColor` is the underside of the paper. */
export default function FoldPanel({ foldColor, className = '', children }) {
  return (
    <div
      className={`fold-panel ${className}`}
      style={foldColor ? { '--fold-color': foldColor } : undefined}
    >
      {children}
    </div>
  )
}
