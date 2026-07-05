import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import usePointerType from '../hooks/usePointerType'

export default function CustomCursor({ reducedMotion }) {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const isFinePointer = usePointerType()
  const active = isFinePointer && !reducedMotion

  useEffect(() => {
    if (!active) return

    document.documentElement.classList.add('custom-cursor')

    const dot = dotRef.current
    const ring = ringRef.current
    const ringPos = { x: window.innerWidth / 2, y: window.innerHeight / 2 }

    const onMove = (e) => {
      gsap.set(dot, { x: e.clientX, y: e.clientY })
      gsap.to(ringPos, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.35,
        ease: 'power3.out',
        onUpdate: () => gsap.set(ring, { x: ringPos.x, y: ringPos.y }),
      })
    }

    const onDown = () => gsap.to(ring, { scale: 0.7, duration: 0.2 })
    const onUp = () => gsap.to(ring, { scale: 1, duration: 0.2 })

    const growTargets = 'a, button, [data-cursor="grow"]'
    const onEnter = (e) => {
      if (e.target.closest?.(growTargets)) {
        gsap.to(ring, { scale: 2.2, duration: 0.3, backgroundColor: 'rgba(255,0,60,0.12)' })
      }
    }
    const onLeave = (e) => {
      if (e.target.closest?.(growTargets)) {
        gsap.to(ring, { scale: 1, duration: 0.3, backgroundColor: 'rgba(255,0,60,0)' })
      }
    }

    window.addEventListener('mousemove', onMove)
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)
    document.addEventListener('mouseover', onEnter)
    document.addEventListener('mouseout', onLeave)

    return () => {
      document.documentElement.classList.remove('custom-cursor')
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
      document.removeEventListener('mouseover', onEnter)
      document.removeEventListener('mouseout', onLeave)
    }
  }, [active])

  if (!active) return null

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[90] h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ember"
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[90] h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border border-ember/70"
      />
    </>
  )
}
