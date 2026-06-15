import { useEffect, useRef, useState, type ReactNode, type CSSProperties } from 'react'

type SectionProps = {
  id?: string
  className?: string
  children: ReactNode
  /** First panel after hero — slides over video with rounded top */
  cover?: boolean
  stackIndex?: number
}

export default function Section({
  id,
  className = '',
  children,
  cover = false,
  stackIndex = 2,
}: SectionProps) {
  const ref = useRef<HTMLElement | null>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.unobserve(el)
        }
      },
      { threshold: 0.08, rootMargin: '0px' },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id={id}
      ref={ref}
      className={`section relative w-full ${cover ? 'stack-panel' : 'section-block'} ${visible ? 'section--visible' : ''} ${className}`}
      style={cover ? ({ '--stack-z': stackIndex } as CSSProperties) : undefined}
      data-stack={cover ? stackIndex : undefined}
    >
      <div className="section-inner mx-auto w-full min-w-0 max-w-7xl px-5 py-14 sm:px-8 sm:py-16 md:px-10 md:py-20 lg:px-16 lg:py-28">
        {children}
      </div>
    </section>
  )
}

type RevealProps = {
  children: ReactNode
  delay?: number
  className?: string
}

export function Reveal({ children, delay = 0, className = '' }: RevealProps) {
  return (
    <div
      className={`reveal-item ${className}`}
      style={{ '--reveal-delay': `${delay}ms` } as CSSProperties}
    >
      {children}
    </div>
  )
}

type SectionHeaderProps = {
  label: string
  title: string
  subtitle?: string
  dark?: boolean
  align?: 'left' | 'center'
}

export function SectionHeader({
  label,
  title,
  subtitle,
  dark = false,
  align = 'left',
}: SectionHeaderProps) {
  const alignClass = align === 'center' ? 'mx-auto text-center' : ''
  const lineClass = align === 'center' ? 'mx-auto' : ''

  return (
    <div className={`mb-8 sm:mb-10 lg:mb-12 ${alignClass}`}>
      <Reveal>
        <div className={`mb-4 flex items-center gap-3 ${align === 'center' ? 'justify-center' : ''}`}>
          <span className={`h-px w-10 ${dark ? 'bg-white/20' : 'bg-neutral-300'} ${lineClass}`} />
          <p className={dark ? 'section-label-light' : 'section-label'}>{label}</p>
        </div>
      </Reveal>
      <Reveal delay={70}>
        <h2
          className={`font-podium text-[clamp(1.75rem,4vw,3.25rem)] uppercase leading-[0.95] tracking-tight ${
            dark ? 'text-white' : 'text-ink'
          }`}
        >
          {title}
        </h2>
      </Reveal>
      {subtitle && (
        <Reveal delay={140}>
          <p
            className={`mt-4 max-w-xl font-inter text-sm leading-[1.7] sm:text-[15px] ${
              dark ? 'text-white/50' : 'text-neutral-500'
            } ${align === 'center' ? 'mx-auto' : ''}`}
          >
            {subtitle}
          </p>
        </Reveal>
      )}
    </div>
  )
}

export function useInView(threshold = 0.12) {
  const ref = useRef<HTMLElement | null>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.unobserve(el)
        }
      },
      { threshold, rootMargin: '-32px 0px' },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold])

  return { ref, visible }
}
