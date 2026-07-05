import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

const LINES = [
  'ACQUIRING SIGNAL',
  'TUNING TO 88.3 — ASHFALL FM',
  'DECODING BROADCAST',
  'SIGNAL LOCKED',
]

export default function LoadingScreen({ onComplete, reducedMotion }) {
  const [percent, setPercent] = useState(0)
  const [lineIndex, setLineIndex] = useState(0)
  const [exiting, setExiting] = useState(false)
  const rootRef = useRef(null)

  useEffect(() => {
    const counter = { val: 0 }
    const duration = reducedMotion ? 0.6 : 2.6

    const tl = gsap.timeline({
      onComplete: () => {
        setExiting(true)
        gsap.to(rootRef.current, {
          yPercent: -100,
          duration: reducedMotion ? 0.25 : 1,
          ease: 'power4.inOut',
          delay: 0.3,
          onComplete: () => onComplete?.(),
        })
      },
    })

    tl.to(counter, {
      val: 100,
      duration,
      ease: 'power1.inOut',
      onUpdate: () => setPercent(Math.floor(counter.val)),
    })

    LINES.forEach((_, i) => {
      tl.call(() => setLineIndex(i), null, (duration / LINES.length) * i)
    })

    return () => tl.kill()
  }, [onComplete, reducedMotion])

  return (
    <div
      ref={rootRef}
      role="status"
      aria-live="polite"
      aria-label={`Loading ASHFALL, ${percent} percent`}
      className={`fixed inset-0 z-[100] bg-void flex flex-col items-center justify-center overflow-hidden ${
        exiting ? 'pointer-events-none' : ''
      }`}
    >
      {/* ambient scanlines */}
      <div className="absolute inset-0 opacity-[0.06] bg-[repeating-linear-gradient(0deg,#fff_0px,#fff_1px,transparent_1px,transparent_3px)]" />
      <div className="absolute inset-0 noise-layer opacity-20" />

      <div className="relative flex flex-col items-center gap-6 px-6">
        <span className="frequency-label">SIGNAL 88.3</span>
        <div className="font-display text-[22vw] leading-none sm:text-[16vw] tracking-tight text-bone select-none">
          {String(percent).padStart(2, '0')}
          <span className="text-ember">%</span>
        </div>
        <div className="h-px w-[60vw] max-w-md bg-white/15 relative overflow-hidden">
          <div
            className="absolute inset-y-0 left-0 bg-ember"
            style={{ width: `${percent}%`, transition: 'width 80ms linear' }}
          />
        </div>
        <p className="font-mono text-[11px] tracking-widest2 text-static uppercase h-4">
          {LINES[lineIndex]}
        </p>
      </div>
    </div>
  )
}
