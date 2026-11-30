const variants = {
  apricot: 'bg-apricot text-aubergine hover:bg-apricot-soft',
  outline: 'border border-current hover:bg-lilac hover:text-aubergine',
  dark: 'bg-aubergine text-lilac hover:bg-aubergine-raised',
  outlineDark:
    'border border-aubergine text-aubergine hover:bg-aubergine hover:text-lilac',
}

/** A link styled as a button. Every action on this page moves to a section. */
export default function Button({
  variant = 'apricot',
  className = 'inline-flex',
  children,
  ...props
}) {
  return (
    <a
      className={`min-h-12 items-center justify-center rounded-sm px-6 py-3 font-semibold transition-colors ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </a>
  )
}
