import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function TiltCard({ children, className = '', reducedMotion, maxTilt = 10 }) {
  const cardRef = useRef(null)
  const glowRef = useRef(null)
  const quick = useRef(null)

  useEffect(() => {
    if (reducedMotion) return
    const card = cardRef.current
    quick.current = {
      x: gsap.quickTo(card, 'rotateY', { duration: 0.5, ease: 'power3.out' }),
      y: gsap.quickTo(card, 'rotateX', { duration: 0.5, ease: 'power3.out' }),
      glowX: gsap.quickTo(glowRef.current, 'x', { duration: 0.4, ease: 'power3.out' }),
      glowY: gsap.quickTo(glowRef.current, 'y', { duration: 0.4, ease: 'power3.out' }),
    }
  }, [reducedMotion])

  const handleMove = (e) => {
    if (reducedMotion || !quick.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    quick.current.x(px * maxTilt * 2)
    quick.current.y(-py * maxTilt * 2)
    quick.current.glowX(px * rect.width)
    quick.current.glowY(py * rect.height)
  }

  const handleLeave = () => {
    if (reducedMotion || !quick.current) return
    quick.current.x(0)
    quick.current.y(0)
  }

  return (
    <div style={{ perspective: '1000px' }} className={className}>
      <div
        ref={cardRef}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        style={{ transformStyle: 'preserve-3d' }}
        className="relative h-full w-full rounded-sm border border-white/10 bg-panel overflow-hidden will-change-transform"
      >
        <div
          ref={glowRef}
          aria-hidden="true"
          className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 h-56 w-56 rounded-full bg-ember/20 blur-3xl"
        />
        <div style={{ transform: 'translateZ(40px)' }} className="relative h-full">
          {children}
        </div>
      </div>
    </div>
  )
}
