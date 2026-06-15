import { useEffect, useState } from 'react'
import Section, { Reveal, SectionHeader } from './Section'
import { PORTFOLIO_GALLERIES, PORTFOLIO_TABS } from '../data/content'

type TabId = keyof typeof PORTFOLIO_GALLERIES

export default function PortfolioSection() {
  const [activeTab, setActiveTab] = useState<TabId>('home')

  useEffect(() => {
    const applyHash = () => {
      const hash = window.location.hash
      if (hash.includes('feature')) setActiveTab('feature')
      else if (hash.includes('commercial')) setActiveTab('commercial')
      else if (hash.includes('domestic')) setActiveTab('domestic')
      else if (hash.includes('portfolio')) setActiveTab('home')
    }
    applyHash()
    window.addEventListener('hashchange', applyHash)
    return () => window.removeEventListener('hashchange', applyHash)
  }, [])

  const images = PORTFOLIO_GALLERIES[activeTab]

  return (
    <Section id="portfolio" className="bg-white">
      <SectionHeader label="Portfolio" title="Our Work" align="center" />

      <Reveal delay={160}>
        <div className="tabs-scroll -mx-5 mb-6 flex gap-1.5 overflow-x-auto px-5 pb-2 sm:mx-0 sm:mb-8 sm:flex-wrap sm:justify-center sm:gap-2 sm:overflow-visible sm:px-0">
          {PORTFOLIO_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`shrink-0 rounded-full px-3.5 py-2 font-inter text-[9px] font-medium uppercase tracking-[0.14em] transition-all duration-500 ease-apple sm:px-4 sm:text-[10px] sm:tracking-[0.16em] md:px-5 ${
                activeTab === tab.id
                  ? 'bg-ink text-white shadow-soft'
                  : 'text-neutral-500 hover:bg-white hover:text-ink'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </Reveal>

      <div className="stagger-grid grid min-w-0 grid-cols-2 gap-1.5 sm:grid-cols-3 sm:gap-2 md:gap-3 lg:grid-cols-4">
        {images.map((src, i) => (
          <div key={`${activeTab}-${src}`} className="pro-img group relative">
            <img
              src={src}
              alt={`${activeTab} ${i + 1}`}
              className="aspect-[3/4] w-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/50 to-transparent p-3 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
              <span className="font-inter text-[10px] uppercase tracking-widest text-white/80">
                {String(i + 1).padStart(2, '0')}
              </span>
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}
