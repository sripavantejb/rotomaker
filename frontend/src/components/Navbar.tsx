import { useState } from 'react'
import { ArrowUpRight, ChevronDown, X } from 'lucide-react'
import { NAV_LINKS, PORTFOLIO_NAV, IMG, CGFX_URL } from '../data/content'

type NavbarProps = {
  menuOpen: boolean
  setMenuOpen: (open: boolean) => void
  variant?: 'hero' | 'light'
}

export default function Navbar({ menuOpen, setMenuOpen, variant = 'hero' }: NavbarProps) {
  const isHero = variant === 'hero'
  const [portfolioOpen, setPortfolioOpen] = useState(false)

  const linkClass = (hero: boolean) =>
    `relative font-inter text-[10px] font-medium uppercase tracking-[0.18em] transition-colors duration-300 after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:transition-all after:duration-300 hover:after:w-full ${
      hero
        ? 'text-white/65 hover:text-white after:bg-white'
        : 'text-neutral-500 hover:text-ink after:bg-ink'
    }`

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-30 transition-all duration-700 ease-apple ${
          isHero ? '' : 'py-3'
        }`}
      >
        <div
          className={`mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 md:px-10 lg:px-16 ${
            isHero ? 'py-4 sm:py-5 lg:py-6' : ''
          }`}
        >
          <div
            className={`flex w-full items-center justify-between transition-all duration-700 ease-apple ${
              isHero
                ? ''
                : 'rounded-full bg-white/85 px-4 py-2.5 shadow-soft backdrop-blur-2xl sm:px-5 sm:py-3 lg:px-7'
            }`}
          >
            <a href="#" className="flex shrink-0 items-center">
              <img
                src={`${IMG}/rmlogo3.png`}
                alt="Rotomaker"
                className={`h-8 w-auto sm:h-10 lg:h-12 ${isHero ? 'brightness-0 invert' : ''}`}
              />
            </a>

            <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-7 lg:flex">
              {NAV_LINKS.map((link) => (
                <a key={link.label} href={link.href} className={linkClass(isHero)}>
                  {link.label}
                </a>
              ))}

              <div
                className="relative"
                onMouseEnter={() => setPortfolioOpen(true)}
                onMouseLeave={() => setPortfolioOpen(false)}
              >
                <a href="#portfolio" className={`${linkClass(isHero)} inline-flex items-center gap-1`}>
                  Portfolio
                  <ChevronDown className="h-3 w-3" />
                </a>
                {portfolioOpen && (
                  <div className="absolute left-1/2 top-full z-50 mt-3 min-w-[160px] -translate-x-1/2 overflow-hidden rounded-xl border border-neutral-200/80 bg-white py-2 shadow-elevated">
                    {PORTFOLIO_NAV.map((item) => (
                      <a
                        key={item.label}
                        href={`#portfolio-${item.tab}`}
                        className="block px-4 py-2 font-inter text-[11px] uppercase tracking-wider text-neutral-600 transition-colors hover:bg-cream hover:text-ink"
                      >
                        {item.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>

              <a
                href={CGFX_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={`${linkClass(isHero)} inline-flex items-center gap-1`}
              >
                CG Services
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </nav>

            <a
              href="#contact"
              className={`group hidden items-center gap-1.5 rounded-full font-inter text-[10px] font-medium uppercase tracking-[0.18em] transition-all duration-500 lg:flex ${
                isHero
                  ? 'border border-white/25 px-5 py-2.5 text-white hover:border-white/50 hover:bg-white/10'
                  : 'bg-ink px-5 py-2.5 text-white hover:bg-ink-soft'
              }`}
            >
              Contact
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover:-translate-y-px group-hover:translate-x-px" />
            </a>

            <button
              type="button"
              aria-label="Open menu"
              className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden"
              onClick={() => setMenuOpen(true)}
            >
              <div className={`h-px w-5 ${isHero ? 'bg-white/90' : 'bg-ink'}`} />
              <div className={`h-px w-5 ${isHero ? 'bg-white/90' : 'bg-ink'}`} />
            </button>
          </div>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-50 bg-ink/98 backdrop-blur-xl transition-all duration-700 ease-apple lg:hidden ${
          menuOpen ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        <div className="flex h-full flex-col px-5 py-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:px-8 sm:py-6">
          <div className="flex items-center justify-between">
            <img src={`${IMG}/rmlogo3.png`} alt="Rotomaker" className="h-10 w-auto brightness-0 invert" />
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setMenuOpen(false)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15"
            >
              <X className="h-4 w-4 text-white" />
            </button>
          </div>

          <div className="flex flex-1 flex-col justify-center gap-1">
            {[...NAV_LINKS, { label: 'Portfolio', href: '#portfolio' }].map((link, i) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="font-podium py-2.5 text-2xl uppercase text-white transition-all duration-700 sm:py-3 sm:text-3xl"
                style={{
                  transitionDelay: `${i * 50 + 80}ms`,
                  opacity: menuOpen ? 1 : 0,
                  transform: menuOpen ? 'translateY(0)' : 'translateY(12px)',
                }}
              >
                {link.label}
              </a>
            ))}
            <p className="section-label-light mt-4">Portfolio</p>
            {PORTFOLIO_NAV.map((item, i) => (
              <a
                key={item.label}
                href={`#portfolio-${item.tab}`}
                onClick={() => setMenuOpen(false)}
                className="py-2 pl-4 font-inter text-sm uppercase tracking-widest text-white/50"
                style={{
                  transitionDelay: `${(i + 6) * 50 + 80}ms`,
                  opacity: menuOpen ? 1 : 0,
                }}
              >
                {item.label}
              </a>
            ))}
          </div>

          <a
            href={CGFX_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mb-3 flex items-center justify-center gap-2 py-3 font-inter text-[11px] uppercase tracking-widest text-white/50"
          >
            CG Services <ArrowUpRight className="h-4 w-4" />
          </a>
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="flex items-center justify-center gap-2 rounded-full bg-white py-4 font-inter text-[11px] uppercase tracking-widest text-ink"
          >
            Contact <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </>
  )
}
