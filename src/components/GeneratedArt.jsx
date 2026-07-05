// Deterministic pseudo-random so the same seed always renders the same skyline.
function mulberry32(seed) {
  return function () {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/**
 * Original generative skyline art used throughout the site in place of
 * licensed photography or renders. Every district gets a unique silhouette
 * derived from its seed.
 */
export function Skyline({ seed = 1, className = '', accent = '#ff003c', towers = 22 }) {
  const rand = mulberry32(seed)
  const width = 1200
  const height = 420
  const bars = Array.from({ length: towers }).map((_, i) => {
    const w = 18 + rand() * 46
    const h = 60 + rand() * 320
    const lit = rand() > 0.55
    return { w, h, lit, x: i }
  })

  let cursor = 0
  const positioned = bars.map((b) => {
    cursor += b.w + rand() * 10
    return { ...b, x: cursor }
  })
  const totalWidth = cursor + 60

  return (
    <svg
      viewBox={`0 0 ${totalWidth} ${height}`}
      preserveAspectRatio="xMidYMax slice"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`fade-${seed}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#050505" stopOpacity="1" />
          <stop offset="35%" stopColor="#050505" stopOpacity="0" />
          <stop offset="100%" stopColor="#050505" stopOpacity="0" />
        </linearGradient>
      </defs>
      {positioned.map((b, i) => (
        <g key={i}>
          <rect
            x={b.x}
            y={height - b.h}
            width={b.w}
            height={b.h}
            fill="#0d0d0d"
            stroke="rgba(245,243,238,0.06)"
          />
          {b.lit && (
            <rect x={b.x + b.w * 0.3} y={height - b.h + 14} width={2.5} height={2.5} fill={accent} opacity="0.9" />
          )}
          {b.lit && (
            <rect x={b.x + b.w * 0.6} y={height - b.h + 30} width={2.5} height={2.5} fill="#f5f3ee" opacity="0.5" />
          )}
        </g>
      ))}
      <rect x="0" y="0" width={totalWidth} height={height} fill={`url(#fade-${seed})`} />
    </svg>
  )
}

/** Angular broadcast-static burst used as an accent shape / divider mark. */
export function StaticBurst({ className = '', color = '#ff003c' }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      <polygon
        points="100,10 118,78 188,60 130,104 168,166 100,132 32,166 70,104 12,60 82,78"
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        opacity="0.85"
      />
    </svg>
  )
}

/** Abstract faction sigil — original geometric mark, unique per seed. */
export function Sigil({ seed = 1, className = '', color = '#ff003c' }) {
  const rand = mulberry32(seed)
  const points = Array.from({ length: 6 }).map((_, i) => {
    const angle = (Math.PI * 2 * i) / 6
    const r = 30 + rand() * 40
    return [50 + Math.cos(angle) * r, 50 + Math.sin(angle) * r]
  })
  const path = points.map((p) => p.join(',')).join(' ')
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <polygon points={path} fill="none" stroke={color} strokeWidth="1.2" />
      <circle cx="50" cy="50" r="3" fill={color} />
    </svg>
  )
}
