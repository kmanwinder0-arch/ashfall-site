import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { Skyline } from './GeneratedArt'

gsap.registerPlugin(ScrollTrigger)

const DISTRICTS = [
  {
    freq: '91.1',
    name: 'Low Static',
    seed: 4,
    copy: 'The flood district. Half of it is underwater by summer, and the other half is squatting in towers nobody finished building.',
  },
  {
    freq: '104.7',
    name: 'The Furnace Line',
    seed: 11,
    copy: 'Old refinery row, still burning off gas nobody sells anymore. The families who work the line run the only economy left standing.',
  },
  {
    freq: '76.5',
    name: 'Glassbank',
    seed: 19,
    copy: 'Where the money used to live. Now it is a bracket of empty towers with one working elevator, held by whoever got there first.',
  },
]

export default function WorldSection({ reducedMotion }) {
  const rootRef = useRef(null)

  useEffect(() => {
    if (reducedMotion) return
    const ctx = gsap.context(() => {
      const sections = gsap.utils.toArray('.district')
      sections.forEach((sec) => {
        const bg = sec.querySelector('.district-bg')
        const fg = sec.querySelector('.district-copy')
        gsap.fromTo(
          bg,
          { yPercent: -12 },
          {
            yPercent: 12,
            ease: 'none',
            scrollTrigger: { trigger: sec, start: 'top bottom', end: 'bottom top', scrub: true },
          }
        )
        gsap.fromTo(
          fg,
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: { trigger: sec, start: 'top 75%', end: 'top 40%', scrub: true },
          }
        )
      })
    }, rootRef)
    return () => ctx.revert()
  }, [reducedMotion])

  return (
    <section id="world" ref={rootRef} className="relative bg-void">
      <div className="px-6 sm:px-10 pt-28 pb-10">
        <p className="frequency-label">DISTRICTS ON THE DIAL</p>
        <h2 className="text-4xl sm:text-6xl mt-4 max-w-3xl">The city is still transmitting.</h2>
      </div>

      {DISTRICTS.map((d) => (
        <div key={d.name} className="district relative h-[80vh] sm:h-[90vh] overflow-hidden border-t border-white/10">
          <div className="district-bg absolute inset-0">
            <Skyline seed={d.seed} className="absolute bottom-0 left-0 w-[140%] h-full" />
            <div className="absolute inset-0 bg-gradient-to-t from-void via-void/60 to-void/10" />
          </div>

          <div className="district-copy relative z-10 h-full flex flex-col justify-end px-6 sm:px-10 pb-16 max-w-xl">
            <span className="frequency-label mb-3">{d.freq} FM</span>
            <h3 className="text-3xl sm:text-5xl mb-4">{d.name}</h3>
            <p className="text-static text-base sm:text-lg font-body normal-case">{d.copy}</p>
          </div>
        </div>
      ))}
    </section>
  )
}
