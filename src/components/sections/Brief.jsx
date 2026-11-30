import SectionHeading from '../ui/SectionHeading.jsx'
import AccountBrief from '../visuals/AccountBrief.jsx'

export default function Brief() {
  return (
    <section
      id="brief"
      aria-labelledby="brief-title"
      className="mx-auto max-w-[90rem] overflow-x-clip px-5 py-20 sm:px-8 lg:px-12 lg:py-24"
    >
      <SectionHeading
        id="brief-title"
        title="The whole account, unfolded on one page."
        className="mb-12 max-w-3xl lg:mb-16"
      >
        No hunting through tabs before a call. This sample brief opens in three
        parts: where things stand, what moved and who does what.
      </SectionHeading>
      <AccountBrief />
    </section>
  )
}
