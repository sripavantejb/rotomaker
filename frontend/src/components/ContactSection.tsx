import { Mail, MapPin, Phone } from 'lucide-react'
import Section, { Reveal, SectionHeader } from './Section'
import Button from './Button'
import { CONTACT, LOCATIONS } from '../data/content'

function ContactRow({
  href,
  icon: Icon,
  label,
  value,
}: {
  href: string
  icon: typeof Mail
  label: string
  value: string
}) {
  return (
    <a
      href={href}
      className="group flex items-center gap-4 rounded-xl border border-transparent px-1 py-3 transition-colors duration-300 hover:border-white/[0.06] hover:bg-white/[0.03] sm:px-3"
    >
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] transition-colors duration-300 group-hover:border-white/20 group-hover:bg-white/[0.08]">
        <Icon className="h-4 w-4 text-white/45 group-hover:text-white/70" strokeWidth={1.5} />
      </span>
      <span className="min-w-0">
        <span className="block font-inter text-[10px] uppercase tracking-[0.18em] text-white/35">
          {label}
        </span>
        <span className="mt-0.5 block break-all font-inter text-sm text-white/75 transition-colors group-hover:text-white sm:break-normal sm:text-[15px]">
          {value}
        </span>
      </span>
    </a>
  )
}

export default function ContactSection() {
  return (
    <Section id="contact" className="relative overflow-hidden bg-neutral-950">
      <div className="pointer-events-none absolute inset-0">
        <img
          src={CONTACT.banner}
          alt=""
          className="h-full w-full scale-105 object-cover opacity-[0.18]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-neutral-950 via-neutral-950/95 to-neutral-950/80" />
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-neutral-950/60" />
      </div>

      <div className="relative grid min-w-0 items-start gap-8 sm:gap-10 md:grid-cols-2 md:gap-12 lg:gap-20 xl:gap-24">
        {/* Left — contact details */}
        <div className="min-w-0 md:pt-2">
          <SectionHeader
            label="Contact"
            title="Reach Us"
            subtitle={CONTACT.heading}
            dark
          />

          <Reveal delay={200}>
            <div className="space-y-5 sm:space-y-6">
              <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-5 backdrop-blur-sm sm:p-7">
                <p className="section-label-light mb-1">Email</p>
                <div className="divide-y divide-white/[0.06]">
                  {CONTACT.emails.map((email) => (
                    <ContactRow
                      key={email}
                      href={`mailto:${email}`}
                      icon={Mail}
                      label="Write to us"
                      value={email}
                    />
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-5 backdrop-blur-sm sm:p-7">
                <p className="section-label-light mb-1">Phone</p>
                <div className="divide-y divide-white/[0.06]">
                  {CONTACT.phones.map((phone) => (
                    <ContactRow
                      key={phone}
                      href={`tel:${phone.replace(/\s/g, '')}`}
                      icon={Phone}
                      label="Call us"
                      value={phone}
                    />
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap sm:gap-4">
                <Button
                  href="mailto:info@rotomaker.com"
                  variant="primary"
                  className="w-full justify-center sm:w-auto"
                >
                  Get in Touch
                </Button>
                <Button
                  href="mailto:mike@rotomaker.com"
                  variant="secondary"
                  className="w-full justify-center sm:w-auto"
                >
                  Request a Bid
                </Button>
              </div>

              <p className="font-inter text-xs leading-relaxed text-white/35 sm:text-[13px]">
                {CONTACT.cta}
              </p>
            </div>
          </Reveal>
        </div>

        {/* Right — locations */}
        <Reveal delay={280}>
          <div className="min-w-0 space-y-5 sm:space-y-6 md:space-y-8 md:pt-4 lg:pt-16">
            <p className="section-label-light lg:mb-2">Our Offices</p>

            {LOCATIONS.map((loc) => (
              <article
                key={loc.country}
                className="group overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.03] transition-colors duration-500 hover:border-white/[0.14]"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={loc.image}
                    alt={loc.country}
                    className="aspect-[16/10] w-full object-cover opacity-85 transition-transform duration-700 ease-apple group-hover:scale-[1.02]"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-neutral-950/20 to-transparent" />
                  <div className="absolute bottom-4 left-5 sm:bottom-5 sm:left-6">
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/30 px-3 py-1.5 backdrop-blur-md">
                      <MapPin className="h-3 w-3 text-white/60" strokeWidth={1.5} />
                      <span className="font-inter text-[10px] font-medium uppercase tracking-[0.16em] text-white/80">
                        {loc.country}
                      </span>
                    </span>
                  </div>
                </div>

                <div className="border-t border-white/[0.06] px-5 py-5 sm:px-6 sm:py-6">
                  <h3 className="font-inter text-xs font-medium uppercase tracking-[0.14em] text-white/70">
                    {loc.country}
                  </h3>
                  <p className="mt-2 max-w-sm font-inter text-sm leading-[1.75] text-white/45">
                    {loc.address}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
