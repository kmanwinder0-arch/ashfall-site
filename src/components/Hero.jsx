import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import CinematicBackdrop from './CinematicBackdrop'

const TITLE = 'ASHFALL'

export default function Hero({ reducedMotion, ready }) {
  const videoRef = useRef(null)
  const titleRef = useRef(null)
  const containerRef = useRef(null)
  const [videoOk, setVideoOk] = useState(true)

  useEffect(() => {
    if (!ready) return
    const letters = titleRef.current.querySelectorAll('.letter')
    const tl = gsap.timeline({ delay: 0.15 })

    tl.set(letters, { yPercent: 120, opacity: 0 })
      .to(letters, {
        yPercent: 0,
        opacity: 1,
        duration: reducedMotion ? 0.3 : 1.1,
        ease: 'power4.out',
        stagger: reducedMotion ? 0 : 0.045,
      })
      .from(
        '.hero-fade',
        {
          y: reducedMotion ? 0 : 24,
          opacity: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
        },
        '-=0.5'
      )

    // slow ambient zoom on the whole hero, like a held establishing shot
    if (!reducedMotion) {
      gsap.to(containerRef.current, {
        scale: 1.06,
        duration: 18,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
      })
    }

    return () => tl.kill()
  }, [ready, reducedMotion])

  return (
    <section
      id="top"
      className="relative h-[100svh] w-full overflow-hidden bg-void flex flex-col justify-end"
    >
      <div ref={containerRef} className="absolute inset-0">
        <CinematicBackdrop reducedMotion={reducedMotion} className="absolute inset-0 h-full w-full" />
        {!reducedMotion && (
          <video
            ref={videoRef}
            className="absolute inset-0 h-full w-full object-cover mix-blend-screen opacity-70"
            autoPlay
            muted
            loop
            playsInline
            preload="none"
            onError={() => setVideoOk(false)}
            style={{ display: videoOk ? 'block' : 'none' }}
          >
            {/* Drop an original establishing-shot loop at this path to replace the generative backdrop above. */}
            <source src="/videos/hero-loop.mp4" type="video/mp4" />
          </video>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-void via-void/40 to-void/10" />
        <div className="absolute inset-0 noise-layer opacity-[0.15]" />
      </div>

      <div className="relative z-10 px-6 sm:px-10 pb-16 sm:pb-20">
        <p className="hero-fade frequency-label mb-4">A CITY WITH ONE SIGNAL LEFT</p>

        <h1
          ref={titleRef}
          className="font-display text-[18vw] sm:text-[15vw] lg:text-[13vw] leading-[0.82] text-bone -ml-1"
          aria-label={TITLE}
        >
          {TITLE.split('').map((char, i) => (
            <span key={i} className="inline-block overflow-hidden align-top">
              <span className="letter inline-block">{char}</span>
            </span>
          ))}
        </h1>

        <div className="hero-fade mt-8 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 max-w-3xl">
          <p className="text-static text-base sm:text-lg max-w-md">
            The last broadcast tower still runs on borrowed power. Everyone in the ashbelt is
            listening — and everyone wants to be the one who controls what it says next.
          </p>
          <a
            href="#world"
            data-cursor="grow"
            className="font-mono text-xs tracking-widest2 uppercase border border-ember text-ember px-6 py-3 hover:bg-ember hover:text-void transition-colors whitespace-nowrap self-start"
          >
            Enter the Ashbelt
          </a>
        </div>
      </div>

      <div className="hero-fade absolute bottom-6 right-6 sm:right-10 font-mono text-[10px] tracking-widest2 text-static hidden sm:block">
        SCROLL TO TUNE IN ↓
      </div>
    </section>
  )
}
