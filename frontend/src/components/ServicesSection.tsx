import { useEffect, useRef, useState } from 'react'
import { Box, Brush, Film, Layers, Move3d, Palette, ScanLine, Sparkles } from 'lucide-react'
import { SERVICES, IMG } from '../data/content'
import { useMediaQuery } from '../hooks/useMediaQuery'
import ServicePanelContent from './ServicePanelContent'

const ICONS = {
  scan: ScanLine,
  brush: Brush,
  move3d: Move3d,
  layers: Layers,
  film: Film,
  box: Box,
  palette: Palette,
  sparkles: Sparkles,
}

const FALLBACK_IMAGES: Record<string, string> = {
  rig: `${IMG}/banner11.jpg`,
  stereo: `${IMG}/banner12.jpg`,
  color: `${IMG}/banner13.jpg`,
  cleanup: `${IMG}/banner14.jpg`,
}

const SERVICES_WITH_ICONS = SERVICES.map((service) => ({
  ...service,
  icon: ICONS[service.icon],
}))

function clamp(n: number, min: number, max: number) {
  return Math.min(Math.max(n, min), max)
}

function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2
}

function panelOpacity(floatIndex: number, index: number) {
  const diff = floatIndex - index

  if (diff <= -1 || diff >= 1) return 0

  if (diff > 0) {
    if (diff <= 0.42) return 1
    if (diff >= 0.58) return 0
    return 1 - easeInOutCubic((diff - 0.42) / 0.16)
  }

  if (diff >= -0.42) return 1
  if (diff <= -0.58) return 0
  return easeInOutCubic((diff + 0.58) / 0.16)
}

function ServicesMobile() {
  const count = SERVICES.length

  return (
    <section id="services" className="section-block bg-ink">
      <div className="section-inner mx-auto w-full min-w-0 max-w-7xl px-5 py-14 sm:px-8 sm:py-16 md:px-10 md:py-20 lg:px-16">
        <header className="mb-8 border-b border-white/[0.06] pb-6 sm:mb-10 sm:pb-8 md:mb-12">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-8 bg-white/25" />
            <p className="section-label-light">Services</p>
          </div>
          <h2 className="font-podium text-[clamp(1.5rem,5vw,1.875rem)] uppercase leading-none tracking-tight text-white">
            VFX Production Services
          </h2>
        </header>

        <div className="divide-y divide-white/[0.06]">
          {SERVICES_WITH_ICONS.map((service, index) => (
            <article key={service.id} className="py-8 first:pt-0 last:pb-0 sm:py-10 md:py-12">
              <ServicePanelContent
                service={service}
                index={index}
                total={count}
                fallbackImages={FALLBACK_IMAGES}
              />
            </article>
          ))}
        </div>

        <div className="mt-10 flex items-center justify-between gap-4 border-t border-white/[0.06] pt-6 sm:mt-12">
          <p className="font-inter text-xs text-white/45 sm:text-sm">
            {count} production services
          </p>
          <img src={`${IMG}/tpn.png`} alt="TPN" className="h-6 w-auto shrink-0 opacity-40 sm:h-7" />
        </div>
      </div>
    </section>
  )
}

function ServicesDesktop() {
  const wrapperRef = useRef<HTMLElement>(null)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let frame = 0

    const update = () => {
      const el = wrapperRef.current
      if (!el) return

      const { top, height } = el.getBoundingClientRect()
      const scrollable = height - window.innerHeight
      if (scrollable <= 0) {
        setProgress(0)
        return
      }

      setProgress(clamp(-top / scrollable, 0, 1))
    }

    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(update)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    update()

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  const count = SERVICES.length
  const floatIndex = progress * (count - 1)
  const activeIndex = Math.min(Math.round(floatIndex), count - 1)

  return (
    <section
      id="services"
      ref={wrapperRef}
      className="section-block relative bg-ink"
      style={{ height: `${count * 90}vh` }}
    >
      <div className="sticky top-0 h-[100dvh] min-h-[100svh] overflow-hidden">
        <div className="mx-auto flex h-full min-w-0 max-w-7xl gap-6 px-5 sm:gap-8 sm:px-8 lg:gap-10 lg:px-10 xl:gap-12 xl:px-16">
          <aside className="hidden w-28 shrink-0 flex-col border-r border-white/[0.06] py-16 pr-6 sm:flex lg:w-36 lg:py-20 lg:pr-8 xl:w-52 xl:py-28 xl:pr-12">
            <p className="section-label-light shrink-0">Services</p>

            <nav className="flex min-h-0 flex-1 flex-col justify-evenly py-10">
              {SERVICES.map((service, i) => {
                const railOpacity = panelOpacity(floatIndex, i)
                return (
                  <div
                    key={service.id}
                    className="flex items-center gap-4"
                    style={{ opacity: 0.15 + railOpacity * 0.85 }}
                  >
                    <span className="w-5 shrink-0 font-inter text-[10px] tabular-nums text-white">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span
                      className="h-px flex-1 bg-white"
                      style={{ opacity: 0.1 + railOpacity * 0.9 }}
                    />
                  </div>
                )
              })}
            </nav>

            <div className="shrink-0 border-t border-white/[0.06] pt-8">
              <p className="font-inter text-3xl font-semibold tabular-nums text-white">
                {String(activeIndex + 1).padStart(2, '0')}
              </p>
              <p className="section-label-light mt-2">of {String(count).padStart(2, '0')}</p>
            </div>
          </aside>

          <div className="grid min-h-0 min-w-0 flex-1 grid-rows-[auto_minmax(0,1fr)_auto] py-14 sm:py-16 lg:py-24 xl:py-28">
            <header className="shrink-0 border-b border-white/[0.06] pb-6 sm:pb-8 xl:pb-10">
              <h2 className="font-podium text-[clamp(1.5rem,3.5vw,2.25rem)] uppercase leading-none tracking-tight text-white">
                VFX Production Services
              </h2>
            </header>

            <div className="relative min-h-0 py-6 sm:py-8 xl:py-12">
              {SERVICES_WITH_ICONS.map((service, index) => {
                const opacity = panelOpacity(floatIndex, index)
                const visible = opacity > 0.01

                return (
                  <article
                    key={service.id}
                    aria-hidden={!visible}
                    className="absolute inset-0 flex items-start"
                    style={{
                      opacity,
                      visibility: visible ? 'visible' : 'hidden',
                      pointerEvents: visible && index === activeIndex ? 'auto' : 'none',
                      zIndex: visible ? 1 : 0,
                    }}
                  >
                    <ServicePanelContent
                      service={service}
                      index={index}
                      total={count}
                      fallbackImages={FALLBACK_IMAGES}
                    />
                  </article>
                )
              })}
            </div>

            <footer className="shrink-0 border-t border-white/[0.06] pt-6 sm:pt-8">
              <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/[0.08]">
                <div
                  className="h-full rounded-full bg-white/60"
                  style={{ width: `${progress * 100}%` }}
                />
              </div>
              <div className="mt-4 flex items-center justify-between gap-4 sm:mt-6 sm:gap-6">
                <p
                  className="min-w-0 truncate font-inter text-xs text-white/50 sm:text-sm"
                  style={{ opacity: panelOpacity(floatIndex, activeIndex) }}
                >
                  {SERVICES[activeIndex].title}
                </p>
                <img src={`${IMG}/tpn.png`} alt="TPN" className="h-7 w-auto shrink-0 opacity-40" />
              </div>
            </footer>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function ServicesSection() {
  const isDesktop = useMediaQuery('(min-width: 1024px)')

  return isDesktop ? <ServicesDesktop /> : <ServicesMobile />
}
