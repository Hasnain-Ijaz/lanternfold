import { useEffect, useRef, useState } from 'react'
import { navLinks } from '../../data/landing.js'
import Button from '../ui/Button.jsx'

export default function MobileMenu() {
  const [open, setOpen] = useState(false)
  const containerRef = useRef(null)
  const toggleRef = useRef(null)

  const close = () => setOpen(false)

  useEffect(() => {
    if (!open) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    const handleOutside = (event) => {
      if (!containerRef.current?.contains(event.target)) setOpen(false)
    }

    document.addEventListener('keydown', handleKeyDown)
    document.addEventListener('pointerdown', handleOutside)
    document.addEventListener('focusin', handleOutside)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('pointerdown', handleOutside)
      document.removeEventListener('focusin', handleOutside)
    }
  }, [open])

  return (
    <div ref={containerRef} className="lg:hidden">
      <button
        ref={toggleRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((current) => !current)}
        className="min-h-12 cursor-pointer rounded-sm border border-dusk px-4 font-semibold"
      >
        {open ? 'Close' : 'Menu'}
      </button>

      <nav
        id="mobile-menu"
        aria-label="Mobile"
        hidden={!open}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-aubergine-line bg-aubergine px-5 pt-3 pb-6 sm:px-8"
      >
        <ul>
          {navLinks.map(({ label, href }) => (
            <li key={href} className="border-b border-aubergine-line">
              <a
                href={href}
                onClick={close}
                className="block py-4 font-display text-2xl font-semibold"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
        <Button href="#signals" onClick={close} className="mt-6 flex w-full">
          Try the dashboard
        </Button>
      </nav>
    </div>
  )
}
