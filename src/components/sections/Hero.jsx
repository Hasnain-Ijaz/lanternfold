import Button from '../ui/Button.jsx'
import PleatEdge from '../ui/PleatEdge.jsx'
import Lantern from '../visuals/Lantern.jsx'
import PaperPlanes from '../visuals/PaperPlanes.jsx'

export default function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title">
      <div className="relative overflow-hidden bg-aubergine text-lilac">
        <PaperPlanes />
        <div className="relative mx-auto grid max-w-[90rem] items-center gap-8 px-5 pt-14 sm:px-8 md:grid-cols-[1.7fr_1fr] md:py-12 lg:grid-cols-[1.35fr_1fr] lg:min-h-[42rem] lg:px-12">
          <div className="relative z-10">
            <h1 id="hero-title" className="text-hero font-semibold">
              See the story behind every account.
            </h1>
            <p className="mt-7 max-w-[46ch] text-lg leading-relaxed text-dusk lg:text-xl">
              Lanternfold brings product, support, people and billing signals
              into one clear brief. Know what changed and what to do next.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button href="#brief">Open the sample brief</Button>
              <Button href="#signals" variant="outline">
                Try the dashboard
              </Button>
            </div>
          </div>
          <Lantern
            cord
            className="-mb-28 w-72 origin-top animate-sway justify-self-center md:mb-0 md:w-full md:max-w-96"
          />
        </div>
      </div>
      <PleatEdge />
    </section>
  )
}
