import { teams } from '../../data/landing.js'
import SectionHeading from '../ui/SectionHeading.jsx'

export default function Teams() {
  return (
    <section
      id="teams"
      aria-labelledby="teams-title"
      className="mx-auto max-w-[90rem] scroll-mt-20 px-5 pb-20 sm:px-8 lg:scroll-mt-24 lg:px-12 lg:pb-24"
    >
      <SectionHeading
        id="teams-title"
        title="Different questions. One shared story."
        className="max-w-3xl"
      >
        Each team comes to an account for its own reasons. Everyone can
        pick up where the last person left off.
      </SectionHeading>

      <ul className="mt-12 border-t border-aubergine lg:mt-16">
        {teams.map(({ name, question, text, link }) => (
          <li
            key={name}
            className="grid gap-4 border-b border-aubergine py-8 md:grid-cols-[1fr_1.6fr] md:gap-x-10 lg:grid-cols-[1fr_1.6fr_12rem] lg:items-center lg:py-10"
          >
            <h3 className="text-2xl font-semibold tracking-tight lg:text-3xl">
              {name}
            </h3>
            <div>
              <p className="text-xl font-medium">“{question}”</p>
              <p className="mt-2 leading-relaxed text-ink-muted">{text}</p>
            </div>
            <a
              href={link.href}
              className="justify-self-start py-3 font-semibold text-iris-deep underline decoration-2 underline-offset-4 transition-colors hover:text-aubergine md:col-start-2 lg:col-start-3"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
