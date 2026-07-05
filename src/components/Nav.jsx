import { useEffect, useRef, useState } from 'react'

const LINKS = [
  { label: 'The City', href: '#world' },
  { label: 'Factions', href: '#factions' },
  { label: 'Captures', href: '#showcase' },
  { label: 'The Signal', href: '#signal' },
]

export default function Nav() {
  const [hidden, setHidden] = useState(false)
  const lastY = useRef(0)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setHidden(y > lastY.current && y > 200)
      lastY.current = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-transform duration-500 ease-out ${
        hidden ? '-translate-y-full' : 'translate-y-0'
      }`}
    >
      <div className="flex items-center justify-between px-6 py-5 sm:px-10 bg-gradient-to-b from-void/90 to-transparent">
        <a href="#top" data-cursor="grow" className="font-display text-xl tracking-widest2 text-bone">
          ASH<span className="text-ember">FALL</span>
        </a>

        <nav aria-label="Primary" className="hidden md:flex items-center gap-8">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              data-cursor="grow"
              className="font-mono text-[11px] tracking-widest2 uppercase text-static hover:text-bone transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="font-mono text-[11px] tracking-widest2 text-ember hidden sm:block">
          ON AIR
        </div>
      </div>
    </header>
  )
}
