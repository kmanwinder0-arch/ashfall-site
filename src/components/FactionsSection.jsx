import TiltCard from './TiltCard'
import { Sigil } from './GeneratedArt'

const FACTIONS = [
  {
    seed: 3,
    name: 'The Relay',
    role: 'Keepers of the tower',
    copy: 'They do not own the city. They own the only thing anyone still trusts — the signal itself. Cross them, and you go quiet.',
  },
  {
    seed: 8,
    name: 'Furnace Row',
    role: 'Refinery families',
    copy: 'Three generations running the last working line. They will keep the lights on for anyone who keeps their name off the broadcast.',
  },
  {
    seed: 15,
    name: 'Glassbank Syndicate',
    role: 'What is left of money',
    copy: 'Old capital in a dead district, still trying to buy a city that stopped taking payment in anything but favors.',
  },
  {
    seed: 21,
    name: 'The Static',
    role: 'Nobody, officially',
    copy: 'A rumor with a following. They jam the signal, then apologize for it beautifully. Half the city thinks they are the good guys.',
  },
]

export default function FactionsSection({ reducedMotion }) {
  return (
    <section id="factions" className="relative bg-void px-6 sm:px-10 py-28">
      <p className="frequency-label">WHO IS ON THE AIR</p>
      <h2 className="text-4xl sm:text-6xl mt-4 mb-14 max-w-3xl">Four factions. One dial.</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {FACTIONS.map((f) => (
          <TiltCard key={f.name} reducedMotion={reducedMotion} className="h-72 sm:h-80">
            <div className="flex h-full flex-col justify-between p-7">
              <div className="flex items-start justify-between">
                <div>
                  <p className="frequency-label mb-2">{f.role}</p>
                  <h3 className="text-2xl sm:text-3xl">{f.name}</h3>
                </div>
                <Sigil seed={f.seed} className="h-12 w-12 shrink-0" />
              </div>
              <p className="text-static text-sm sm:text-base font-body normal-case max-w-sm">{f.copy}</p>
            </div>
          </TiltCard>
        ))}
      </div>
    </section>
  )
}
