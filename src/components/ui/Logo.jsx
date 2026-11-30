export default function Logo() {
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg viewBox="6 6 36 36" className="size-8" aria-hidden="true">
        <path d="M7 15 20 7l-3 17 3 17-13-8Z" className="fill-iris" />
        <path d="m41 15-13-8 3 17-3 17 13-8Z" fill="#A58CF2" />
        <path d="M20 7h8l3 17-3 17h-8l-3-17Z" className="fill-apricot" />
      </svg>
      <span className="font-display text-xl font-semibold tracking-tight">
        Lanternfold
      </span>
    </span>
  )
}
