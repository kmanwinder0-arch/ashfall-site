import { useEffect, useRef } from 'react'

export default function CaptureWaveform({ reducedMotion, seed = 1 }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let raf
    let width, height, dpr
    let t = seed * 10

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = canvas.clientWidth
      height = canvas.clientHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    function draw() {
      ctx.fillStyle = '#0d0d0d'
      ctx.fillRect(0, 0, width, height)

      const bars = 48
      const barW = width / bars
      for (let i = 0; i < bars; i++) {
        const n = Math.sin(i * 0.4 + t * 0.05) * 0.5 + Math.sin(i * 0.15 - t * 0.03) * 0.5
        const h = Math.abs(n) * height * 0.6 + 4
        ctx.fillStyle = i % 7 === 0 ? '#ff003c' : 'rgba(245,243,238,0.35)'
        ctx.fillRect(i * barW + 1, height / 2 - h / 2, barW - 2, h)
      }

      // scanline sweep
      const sweepX = ((t * 1.4) % (width + 200)) - 100
      const grad = ctx.createLinearGradient(sweepX - 60, 0, sweepX + 60, 0)
      grad.addColorStop(0, 'rgba(255,0,60,0)')
      grad.addColorStop(0.5, 'rgba(255,0,60,0.18)')
      grad.addColorStop(1, 'rgba(255,0,60,0)')
      ctx.fillStyle = grad
      ctx.fillRect(0, 0, width, height)

      t += reducedMotion ? 0 : 1
      raf = requestAnimationFrame(draw)
    }
    draw()

    return () => {
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(raf)
    }
  }, [reducedMotion, seed])

  return <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 h-full w-full" />
}
