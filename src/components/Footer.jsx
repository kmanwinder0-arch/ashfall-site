export default function Footer() {
  return (
    <footer className="relative bg-void border-t border-white/10 px-6 sm:px-10 py-12">
      <div className="flex flex-col sm:flex-row justify-between gap-8">
        <div>
          <p className="font-display text-2xl tracking-widest2">
            ASH<span className="text-ember">FALL</span>
          </p>
          <p className="text-static text-sm mt-3 max-w-sm font-body normal-case">
            ASHFALL is an original, fictional work created for this concept site. Any resemblance
            to real places, people, or broadcasts is coincidental.
          </p>
        </div>

        <div className="flex gap-12 font-mono text-[11px] tracking-widest2 uppercase text-static">
          <div className="flex flex-col gap-3">
            <span className="text-bone">Studio</span>
            <a href="#top" className="hover:text-ember transition-colors">About</a>
            <a href="#top" className="hover:text-ember transition-colors">Careers</a>
          </div>
          <div className="flex flex-col gap-3">
            <span className="text-bone">Signal</span>
            <a href="#showcase" className="hover:text-ember transition-colors">Captures</a>
            <a href="#factions" className="hover:text-ember transition-colors">Factions</a>
          </div>
        </div>
      </div>

      <div className="mt-12 flex flex-col sm:flex-row justify-between gap-3 font-mono text-[10px] tracking-widest2 text-static/70 uppercase">
        <span>© {new Date().getFullYear()} Ashbelt Transmission Co. — a fictional studio</span>
        <span>Built with React · Three.js · GSAP</span>
      </div>
    </footer>
  )
}
