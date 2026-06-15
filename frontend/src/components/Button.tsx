import { ArrowUpRight } from 'lucide-react'
import type { ReactNode } from 'react'

type ButtonProps = {
  href: string
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'ghost' | 'dark'
  className?: string
}

export default function Button({
  href,
  children,
  variant = 'primary',
  className = '',
}: ButtonProps) {
  const base =
    'group inline-flex items-center gap-2 rounded-full font-inter text-[10px] font-medium uppercase tracking-widest transition-all duration-500 ease-apple sm:text-[11px]'

  const variants = {
    primary:
      'bg-white px-5 py-2.5 text-ink shadow-soft hover:scale-[1.02] hover:shadow-card sm:px-6 sm:py-3',
    secondary:
      'border border-white/25 bg-white/5 px-5 py-2.5 text-white backdrop-blur-md hover:border-white/45 hover:bg-white/10 sm:px-6 sm:py-3',
    ghost:
      'border border-ink/10 px-5 py-2.5 text-ink hover:border-ink/25 hover:bg-ink/[0.03] sm:px-6 sm:py-3',
    dark: 'bg-ink px-5 py-2.5 text-white hover:bg-ink-soft sm:px-6 sm:py-3',
  }

  return (
    <a href={href} className={`${base} ${variants[variant]} ${className}`}>
      {children}
      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover:-translate-y-px group-hover:translate-x-px" />
    </a>
  )
}
