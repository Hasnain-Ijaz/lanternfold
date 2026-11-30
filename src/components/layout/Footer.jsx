import { unavailablePages } from '../../data/landing.js'
import Logo from '../ui/Logo.jsx'

export default function Footer() {
  return (
    <footer className="bg-aubergine text-lilac">
      <div className="mx-auto grid max-w-[90rem] gap-10 px-5 py-14 sm:px-8 md:grid-cols-2 lg:px-12">
        <div>
          <Logo />
          <p className="mt-5 max-w-[48ch] leading-relaxed text-dusk">
            Lanternfold is a fictional brand, and this site is a portfolio demo.
            The product, accounts and data shown here are made up.
          </p>
        </div>
        <div className="md:justify-self-end">
          <h2 className="font-semibold">Not included in this demo</h2>
          <ul className="mt-4 flex max-w-sm flex-wrap gap-x-6 gap-y-2 text-dusk">
            {unavailablePages.map((page) => (
              <li key={page}>{page}</li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}
