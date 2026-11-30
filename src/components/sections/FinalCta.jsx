import Button from '../ui/Button.jsx'
import PleatEdge from '../ui/PleatEdge.jsx'

export default function FinalCta() {
  return (
    <section aria-labelledby="closing-title" className="bg-apricot">
      <PleatEdge />
      <div className="mx-auto grid max-w-[90rem] gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[1.6fr_1fr] lg:items-end lg:px-12 lg:py-24">
        <h2 id="closing-title" className="text-hero font-semibold">
          Bring your next conversation to light.
        </h2>
        <div>
          <p className="max-w-[40ch] text-lg leading-relaxed">
            Lanternfold is a fictional product, so there’s nothing to sign up
            for. You can still explore the sample brief and dashboard.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button href="#brief" variant="dark">
              Open the sample brief
            </Button>
            <Button href="#signals" variant="outlineDark">
              Try the dashboard
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
