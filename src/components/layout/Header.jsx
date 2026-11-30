import { navLinks } from '../../data/landing.js'
import Button from '../ui/Button.jsx'
import Logo from '../ui/Logo.jsx'
import MobileMenu from './MobileMenu.jsx'

export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-aubergine text-lilac">
      <div className="relative mx-auto flex h-18 max-w-[90rem] items-center justify-between px-5 sm:px-8 lg:px-12">
        <a
          href="#top"
          aria-label="Lanternfold, back to top"
          className="flex"
        >
          <Logo />
        </a>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex gap-8">
            {navLinks.map(({ label, href }) => (
              <li key={href}>
                <a
                  href={href}
                  className="py-2 font-medium text-dusk transition-colors hover:text-apricot"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <Button href="#signals" className="hidden lg:inline-flex">
          Try the dashboard
        </Button>
        <MobileMenu />
      </div>
    </header>
  )
}
