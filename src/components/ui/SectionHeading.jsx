export default function SectionHeading({
  id,
  title,
  children,
  className = '',
  textClassName = 'text-ink-muted',
}) {
  return (
    <div className={className}>
      <h2 id={id} className="text-title font-semibold">
        {title}
      </h2>
      <p className={`mt-5 max-w-[52ch] text-lg leading-relaxed ${textClassName}`}>
        {children}
      </p>
    </div>
  )
}
