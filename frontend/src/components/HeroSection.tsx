import { useEffect, useRef } from 'react'
import Button from './Button'
import { HERO_STATS, CONTACT } from '../data/content'

const VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260606_154941_df1a96e1-a06f-450c-bd02-d863414cc1a0.mp4'

export default function HeroSection() {
  const mediaRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => {
      const vh = window.innerHeight
      const progress = Math.min(window.scrollY / vh, 1)

      if (mediaRef.current) {
        mediaRef.current.style.transform = `scale(${1 + progress * 0.06})`
        mediaRef.current.style.filter = `brightness(${1 - progress * 0.45})`
      }

      if (contentRef.current) {
        contentRef.current.style.opacity = `${1 - progress * 0.85}`
        contentRef.current.style.transform = `translateY(${progress * -48}px)`
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section id="home" className="hero-stack sticky top-0 z-[1] h-[100dvh] min-h-[100svh] w-full overflow-hidden">
      <div ref={mediaRef} className="hero-stack__media absolute inset-0 will-change-transform">
        <video autoPlay muted loop playsInline className="h-full w-full object-cover">
          <source src={VIDEO_URL} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30" />
      </div>

      <div
        ref={contentRef}
        className="hero-stack__content relative z-10 flex h-full w-full items-end will-change-transform sm:items-center"
      >
        <div className="w-full min-w-0 px-5 pb-[max(3.5rem,env(safe-area-inset-bottom))] pt-24 sm:px-8 sm:pb-20 sm:pt-28 md:px-10 lg:px-16 lg:pt-32">
          <div className="mx-auto w-full min-w-0 max-w-7xl">
            <div className="max-w-2xl min-w-0">
              <h1 className="font-podium uppercase leading-[0.9] tracking-tight text-white">
                <span className="block animate-fade-up text-[clamp(2.25rem,10vw,5.5rem)]">Every Frame.</span>
                <span className="block animate-fade-up-delay-1 text-[clamp(2.25rem,10vw,5.5rem)] text-white/90">
                  Perfectly Crafted.
                </span>
              </h1>

              <p className="animate-fade-up-delay-2 mt-5 max-w-lg font-inter text-sm leading-[1.7] text-white/55 sm:mt-6 sm:text-[15px]">
                World-class VFX outsourcing — rotoscoping, keying, matchmove, paint, cleanup, and
                stereo conversion for feature films, commercials, and television.
              </p>

              <div className="animate-fade-up-delay-3 mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap">
                <Button href="#portfolio" variant="primary" className="w-full justify-center sm:w-auto">
                  View Portfolio
                </Button>
                <Button href="#contact" variant="secondary" className="w-full justify-center sm:w-auto">
                  Get a Quote
                </Button>
              </div>

              <p className="animate-fade-up-delay-3 mt-4 font-inter text-[11px] leading-relaxed text-white/40 sm:mt-5 sm:text-xs">
                {CONTACT.cta}
              </p>
            </div>

            <div className="animate-fade-up-delay-4 mt-10 sm:mt-14 lg:mt-20">
              <div className="grid grid-cols-2 divide-x divide-y divide-white/10 overflow-hidden rounded-xl border border-white/10 bg-white/5 backdrop-blur-md sm:grid-cols-4 sm:divide-y-0 sm:rounded-2xl">
                {HERO_STATS.map((stat) => (
                  <div key={stat.label} className="min-w-0 px-3 py-3.5 sm:px-6 sm:py-5 md:px-8 md:py-6">
                    <p className="font-inter text-base font-semibold tracking-tight text-white sm:text-xl md:text-2xl">
                      {stat.value}
                    </p>
                    <p className="mt-1 section-label-light text-[9px] sm:text-[10px]">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 sm:flex">
        <span className="section-label-light">Scroll</span>
        <div className="scroll-hint h-8 w-px bg-white/40" />
      </div>
    </section>
  )
}
