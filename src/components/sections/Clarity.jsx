import FoldPanel from '../ui/FoldPanel.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'
import LightCollage from '../visuals/LightCollage.jsx'

export default function Clarity() {
  return (
    <section
      id="clarity"
      aria-labelledby="clarity-title"
      className="mx-auto max-w-[96rem] -scroll-mt-16 px-3 py-20 sm:px-6 lg:-scroll-mt-20 lg:py-24"
    >
      <FoldPanel
        className="bg-aubergine px-5 py-16 text-lilac sm:px-8 lg:px-14 lg:py-20"
        foldColor="#6D4AE0"
      >
        <SectionHeading
          id="clarity-title"
          title="Four signals. One clear next step."
          className="mb-14 max-w-3xl"
          textClassName="text-dusk"
        >
          Every signal adds a little light. Seen together, they show what to do
          next and why it makes sense.
        </SectionHeading>
        <LightCollage />
      </FoldPanel>
    </section>
  )
}
