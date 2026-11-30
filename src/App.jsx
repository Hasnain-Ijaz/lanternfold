import Footer from './components/layout/Footer.jsx'
import Header from './components/layout/Header.jsx'
import Brief from './components/sections/Brief.jsx'
import Clarity from './components/sections/Clarity.jsx'
import FinalCta from './components/sections/FinalCta.jsx'
import Hero from './components/sections/Hero.jsx'
import Signals from './components/sections/Signals.jsx'
import Teams from './components/sections/Teams.jsx'

export default function App() {
  return (
    <>
      <a
        href="#main"
        className="fixed top-3 left-3 z-50 -translate-y-24 bg-lilac px-4 py-3 font-semibold text-aubergine focus:translate-y-0"
      >
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="focus:shadow-none focus:outline-none">
        <Hero />
        <Brief />
        <Signals />
        <Clarity />
        <Teams />
        <FinalCta />
      </main>
      <Footer />
    </>
  )
}
