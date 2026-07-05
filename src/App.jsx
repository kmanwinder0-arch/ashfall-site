import { useEffect, useState } from 'react'
import ScrollTrigger from 'gsap/ScrollTrigger'
import gsap from 'gsap'

import useReducedMotion from './hooks/useReducedMotion'
import { initLenis, destroyLenis } from './lib/lenis'

import LoadingScreen from './components/LoadingScreen'
import CustomCursor from './components/CustomCursor'
import Nav from './components/Nav'
import Hero from './components/Hero'
import WorldSection from './components/WorldSection'
import FactionsSection from './components/FactionsSection'
import ShowcaseHorizontal from './components/ShowcaseHorizontal'
import FinalSignalSection from './components/FinalSignalSection'
import Footer from './components/Footer'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const reducedMotion = useReducedMotion()
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    initLenis({ reducedMotion })
    return () => destroyLenis()
  }, [reducedMotion])

  useEffect(() => {
    if (loaded) {
      // give the DOM a tick to settle before measuring scroll triggers
      const id = requestAnimationFrame(() => ScrollTrigger.refresh())
      return () => cancelAnimationFrame(id)
    }
  }, [loaded])

  return (
    <>
      <a
        href="#top"
        className="sr-only focus:not-sr-only focus:fixed focus:z-[200] focus:top-4 focus:left-4 focus:bg-ember focus:text-void focus:px-4 focus:py-2 font-mono text-xs uppercase tracking-widest2"
      >
        Skip to content
      </a>

      {!loaded && <LoadingScreen onComplete={() => setLoaded(true)} reducedMotion={reducedMotion} />}

      <CustomCursor reducedMotion={reducedMotion} />

      <div className={loaded ? 'opacity-100' : 'opacity-0'} style={{ transition: 'opacity 0.4s ease' }}>
        <Nav />
        <main>
          <Hero reducedMotion={reducedMotion} ready={loaded} />
          <WorldSection reducedMotion={reducedMotion} />
          <FactionsSection reducedMotion={reducedMotion} />
          <ShowcaseHorizontal reducedMotion={reducedMotion} />
          <FinalSignalSection reducedMotion={reducedMotion} />
        </main>
        <Footer />
      </div>
    </>
  )
}
