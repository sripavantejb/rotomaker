import Section, { Reveal, SectionHeader } from './Section'
import { ABOUT_COPY, IMG } from '../data/content'

export default function AboutSection() {
  return (
    <Section id="about" cover stackIndex={2} className="bg-cream">
      <div className="grid min-w-0 items-center gap-8 sm:gap-10 md:grid-cols-2 md:gap-12 lg:gap-20">
        <div className="min-w-0">
          <SectionHeader
            label="About"
            title="Your Offshore VFX Partner"
            subtitle={ABOUT_COPY.lede}
          />

          <Reveal delay={100}>
            <p className="max-w-lg font-inter text-sm leading-[1.8] text-neutral-600 sm:text-[15px]">
              {ABOUT_COPY.body}
            </p>
          </Reveal>

          <Reveal delay={180} className="mt-6 sm:mt-8">
            <img src={`${IMG}/tpn.png`} alt="TPN Certified" className="h-8 w-auto opacity-80 sm:h-10" />
          </Reveal>
        </div>

        <Reveal delay={120} className="min-w-0">
          <div className="pro-img">
            <img
              src={`${IMG}/rmevent.jpg`}
              alt="Rotomaker team"
              className="aspect-[4/3] w-full object-cover sm:aspect-[16/10]"
              loading="lazy"
            />
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
