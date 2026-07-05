import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import CaptureWaveform from './CaptureWaveform'

gsap.registerPlugin(ScrollTrigger)

const CAPTURES = [
  { code: '00:04:12', title: 'Rooftop Pursuit', note: 'Furnace Row, night', seed: 2 },
  { code: '00:11:47', title: 'The Toll Bridge Standoff', note: 'Low Static, dusk', seed: 5 },
  { code: '00:19:03', title: 'Elevator Job', note: 'Glassbank, interior', seed: 9 },
  { code: '00:26:55', title: 'Broadcast Interrupted', note: 'The Relay Tower', seed: 13 },
]

export default function ShowcaseHorizontal({ reducedMotion }) {
  const wrapRef = useRef(null)
  const trackRef = useRef(null)

  useEffect(() => {
    if (reducedMotion) return
    const ctx = gsap.context(() => {
      const track = trackRef.current
      const getDistance = () => track.scrollWidth - window.innerWidth

      gsap.to(track, {
        x: () => -getDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: wrapRef.current,
          start: 'top top',
          end: () => `+=${getDistance() + window.innerHeight}`,
          scrub: 0.6,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      })
    }, wrapRef)
    return () => ctx.revert()
  }, [reducedMotion])

  return (
    <section id="showcase" ref={wrapRef} className="relative bg-void overflow-hidden">
      {reducedMotion ? (
        <div className="px-6 sm:px-10 py-24">
          <SectionHeading />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-12">
            {CAPTURES.map((c) => (
              <CapturePanel key={c.title} c={c} reducedMotion={reducedMotion} static />
            ))}
          </div>
        </div>
      ) : (
        <div className="h-screen flex flex-col justify-center">
          <div className="px-6 sm:px-10 mb-8">
            <SectionHeading />
          </div>
          <div ref={trackRef} className="flex gap-6 px-6 sm:px-10 w-max">
            {CAPTURES.map((c) => (
              <CapturePanel key={c.title} c={c} reducedMotion={reducedMotion} />
            ))}
          </div>
        </div>
      )}
    </section>
  )
}

function SectionHeading() {
  return (
    <>
      <p className="frequency-label">FIELD CAPTURES</p>
      <h2 className="text-4xl sm:text-6xl mt-4 max-w-2xl">Recorded off the tower feed.</h2>
    </>
  )
}

function CapturePanel({ c, reducedMotion, static: isStatic }) {
  return (
    <div
      className={`relative shrink-0 ${
        isStatic ? 'w-full h-64' : 'w-[85vw] sm:w-[55vw] lg:w-[38vw] h-[48vh] sm:h-[55vh]'
      } border border-white/10 overflow-hidden`}
    >
      <CaptureWaveform reducedMotion={reducedMotion} seed={c.seed} />
      <div className="absolute inset-0 bg-gradient-to-t from-void/90 via-transparent to-void/40" />
      <div className="absolute inset-0 flex flex-col justify-between p-6">
        <span className="font-mono text-[11px] tracking-widest2 text-ember">{c.code}</span>
        <div>
          <h3 className="text-xl sm:text-2xl">{c.title}</h3>
          <p className="font-mono text-[11px] tracking-widest2 text-static uppercase mt-1">{c.note}</p>
        </div>
      </div>
    </div>
  )
}
