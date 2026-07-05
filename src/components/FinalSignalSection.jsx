import { Suspense, lazy, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const FinalScene = lazy(() => import('../three/FinalScene'))

export default function FinalSignalSection({ reducedMotion }) {
  const rootRef = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = rootRef.current
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { rootMargin: '200px' }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (reducedMotion) return
    const ctx = gsap.context(() => {
      gsap.from('.signal-copy > *', {
        y: 30,
        opacity: 0,
        stagger: 0.12,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: { trigger: rootRef.current, start: 'top 60%' },
      })
    }, rootRef)
    return () => ctx.revert()
  }, [reducedMotion])

  return (
    <section id="signal" ref={rootRef} className="relative h-[100svh] w-full overflow-hidden bg-void">
      <div className="absolute inset-0">
        {inView && (
          <Suspense fallback={<div className="absolute inset-0 bg-void" />}>
            <FinalScene reducedMotion={reducedMotion} />
          </Suspense>
        )}
      </div>

      <div className="signal-copy relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
        <p className="frequency-label mb-5">FINAL TRANSMISSION</p>
        <h2 className="font-display text-5xl sm:text-7xl lg:text-8xl max-w-4xl">
          The tower is still standing.
        </h2>
        <p className="text-static mt-6 max-w-lg text-base sm:text-lg font-body normal-case">
          Whoever holds it next decides what the city hears. ASHFALL is coming to consoles and PC.
        </p>
        <a
          href="#top"
          data-cursor="grow"
          className="mt-10 font-mono text-xs tracking-widest2 uppercase border border-ember text-ember px-7 py-3 hover:bg-ember hover:text-void transition-colors"
        >
          Back to the Beginning
        </a>
      </div>
    </section>
  )
}
