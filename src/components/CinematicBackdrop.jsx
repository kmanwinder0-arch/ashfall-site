import { useEffect, useRef } from 'react'

export default function CinematicBackdrop({ reducedMotion, className = '' }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let raf
    let particles = []
    let width, height, dpr

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = canvas.clientWidth
      height = canvas.clientHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    function spawn(n) {
      const arr = []
      for (let i = 0; i < n; i++) {
        arr.push({
          x: Math.random() * width,
          y: height + Math.random() * height,
          r: 0.6 + Math.random() * 2.2,
          speed: 0.15 + Math.random() * 0.5,
          drift: (Math.random() - 0.5) * 0.3,
          flicker: Math.random() * Math.PI * 2,
          hue: Math.random() > 0.75 ? 'ember' : 'bone',
        })
      }
      return arr
    }

    resize()
    particles = spawn(reducedMotion ? 0 : 70)
    window.addEventListener('resize', resize)

    function draw() {
      ctx.clearRect(0, 0, width, height)

      // base vignette gradient
      const grad = ctx.createRadialGradient(
        width * 0.5,
        height * 0.65,
        0,
        width * 0.5,
        height * 0.65,
        width * 0.75
      )
      grad.addColorStop(0, 'rgba(122,0,32,0.18)')
      grad.addColorStop(0.55, 'rgba(13,13,13,0.4)')
      grad.addColorStop(1, 'rgba(5,5,5,1)')
      ctx.fillStyle = grad
      ctx.fillRect(0, 0, width, height)

      particles.forEach((p) => {
        p.y -= p.speed
        p.x += Math.sin(p.flicker) * p.drift
        p.flicker += 0.02
        if (p.y < -10) {
          p.y = height + 10
          p.x = Math.random() * width
        }
        const alpha = 0.35 + Math.sin(p.flicker) * 0.25
        ctx.beginPath()
        ctx.fillStyle =
          p.hue === 'ember' ? `rgba(255,77,109,${Math.max(alpha, 0.1)})` : `rgba(245,243,238,${Math.max(alpha * 0.4, 0.05)})`
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fill()
      })

      if (!reducedMotion) raf = requestAnimationFrame(draw)
    }

    draw()

    return () => {
      window.removeEventListener('resize', resize)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [reducedMotion])

  return <canvas ref={canvasRef} aria-hidden="true" className={className} />
}
