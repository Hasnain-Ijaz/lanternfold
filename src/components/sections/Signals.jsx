import { signalFeatures } from '../../data/landing.js'
import FoldPanel from '../ui/FoldPanel.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import SignalBoard from '../visuals/SignalBoard.jsx'

export default function Signals() {
  return (
    <section id="signals" aria-labelledby="signals-title" className="bg-iris-mist">
      <div className="mx-auto grid max-w-[90rem] gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[5fr_7fr] lg:gap-16 lg:px-12 lg:py-24">
        <div className="lg:flex lg:flex-col">
          <SectionHeading id="signals-title" title="Notice small shifts early.">
            A dip in use rarely explains itself. Put it beside everything else
            that happened, and the reason is easier to find.
          </SectionHeading>
          <dl className="mt-10 border-t border-iris-soft lg:flex lg:flex-1 lg:flex-col">
            {signalFeatures.map(({ title, text }) => (
              <div
                key={title}
                className="border-b border-iris-soft py-5 lg:flex lg:flex-1 lg:flex-col lg:justify-center"
              >
                <dt className="font-display text-xl font-semibold lg:text-2xl">{title}</dt>
                <dd className="mt-1.5 leading-relaxed text-ink-muted lg:text-lg">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
        <FoldPanel className="min-w-0 self-start bg-iris p-2 sm:p-6" foldColor="#FFB070">
          <SignalBoard />
        </FoldPanel>
      </div>
    </section>
  )
}
