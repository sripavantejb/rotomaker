import type { CSSProperties } from 'react'
import { ExternalLink, Globe, Mail } from 'lucide-react'
import {
  FOOTER_ABOUT_LINKS,
  FOOTER_RESOURCE_LINKS,
  FOOTER_SOCIAL,
  IMG,
} from '../data/content'

const SOCIAL_ICONS = {
  mail: Mail,
  globe: Globe,
  external: ExternalLink,
}

export default function Footer() {
  return (
    <footer
      className="stack-footer relative overflow-hidden bg-black"
      style={{ '--stack-z': 1 } as CSSProperties}
    >
      <div className="relative z-10 mx-auto max-w-7xl px-5 pt-10 pb-6 sm:px-8 sm:pt-14 md:px-10 md:pt-16 lg:px-16 lg:pt-20">
        <div className="grid gap-8 sm:grid-cols-2 sm:gap-10 md:gap-12 lg:grid-cols-3 lg:gap-16">
          {/* Brand */}
          <div>
            <img
              src={`${IMG}/rmlogo3.png`}
              alt="Rotomaker"
              className="h-9 w-auto brightness-0 invert"
            />
            <p className="mt-5 max-w-[260px] font-inter text-[13px] leading-[1.75] text-white/40">
              Your offshore VFX partner — rotoscoping, keying, matchmove, paint, and stereo
              conversion for global productions.
            </p>
            <div className="mt-7 flex items-center gap-2.5">
              {FOOTER_SOCIAL.map((item) => {
                const Icon = SOCIAL_ICONS[item.icon]
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    aria-label={item.label}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.04] text-white/45 transition-colors duration-300 hover:border-white/20 hover:bg-white/[0.08] hover:text-white"
                  >
                    <Icon className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </a>
                )
              })}
            </div>
            <div className="mt-8">
              <img src={`${IMG}/tpn.png`} alt="TPN Certified" className="h-8 w-auto opacity-50" />
            </div>
          </div>

          {/* About */}
          <div>
            <h3 className="font-inter text-sm font-medium text-white">About Us</h3>
            <nav className="mt-5 flex flex-col gap-3">
              {FOOTER_ABOUT_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.external ? '_blank' : undefined}
                  rel={link.external ? 'noopener noreferrer' : undefined}
                  className="font-inter text-[13px] text-white/40 transition-colors duration-300 hover:text-white/80"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Resources — full width on sm, third col on lg */}
          <div className="sm:col-span-2 lg:col-span-1">
            <h3 className="font-inter text-sm font-medium text-white">Resources</h3>
            <nav className="mt-5 grid gap-3 sm:grid-cols-2 sm:gap-x-10 lg:grid-cols-1">
              {FOOTER_RESOURCE_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="font-inter text-[13px] text-white/40 transition-colors duration-300 hover:text-white/80"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
        </div>

        <div className="mt-10 border-t border-white/[0.08] pt-5 sm:mt-14 sm:pt-6">
          <p className="text-center font-inter text-[11px] text-white/30 sm:text-right">
            &copy; {new Date().getFullYear()} by Rotomaker. All Rights Reserved.
          </p>
        </div>
      </div>

      {/* Giant wordmark */}
      <div className="footer-wordmark-wrap pointer-events-none relative z-0 select-none">
        <div className="footer-wordmark-glow" aria-hidden />
        <div className="relative mx-auto max-w-[100vw] overflow-hidden px-4 pb-0">
          <p className="footer-wordmark text-center uppercase">
            R<span className="footer-wordmark-accent">O</span>TOMAKER
            <sup className="footer-wordmark-mark">&reg;</sup>
          </p>
        </div>
      </div>
    </footer>
  )
}
