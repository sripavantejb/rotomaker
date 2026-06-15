import type { LucideIcon } from 'lucide-react'
import { IMG } from '../data/content'

type Service = {
  id: string
  title: string
  description: string
  before?: string
  after?: string
  icon: LucideIcon
}

type ServicePanelContentProps = {
  service: Service
  index: number
  total: number
  fallbackImages: Record<string, string>
}

export default function ServicePanelContent({
  service,
  index,
  total,
  fallbackImages,
}: ServicePanelContentProps) {
  const Icon = service.icon

  return (
    <div className="grid w-full min-w-0 items-start gap-6 sm:gap-8 md:gap-10 lg:grid-cols-2 lg:gap-14 xl:gap-20">
      <div className="flex min-w-0 flex-col gap-4 sm:gap-5 md:gap-6 lg:gap-7 lg:pr-4 xl:pr-8">
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 md:gap-4">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 sm:h-10 sm:w-10 md:h-11 md:w-11">
            <Icon className="h-4 w-4 text-white/65 sm:h-5 sm:w-5" strokeWidth={1.5} />
          </div>
          <p className="min-w-0 section-label-light text-[9px] leading-relaxed sm:text-[10px]">
            {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')} — {service.title}
          </p>
        </div>

        <h3 className="font-podium text-[clamp(1.25rem,4vw,2rem)] uppercase leading-[0.95] tracking-tight text-white">
          {service.title}
        </h3>

        <p className="max-w-md font-inter text-sm leading-[1.85] text-white/50 sm:text-[15px]">
          {service.description}
        </p>
      </div>

      <div className="w-full lg:pt-1">
        {service.before && service.after ? (
          <div className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:gap-8">
            <figure className="min-w-0">
              <figcaption className="section-label-light mb-2 sm:mb-3">Before</figcaption>
              <div className="overflow-hidden rounded-lg border border-white/10 sm:rounded-xl">
                <img
                  src={service.before}
                  alt={`${service.title} before`}
                  className="aspect-[4/3] w-full object-cover"
                  loading="lazy"
                />
              </div>
            </figure>
            <figure className="min-w-0">
              <figcaption className="section-label-light mb-2 sm:mb-3">After</figcaption>
              <div className="overflow-hidden rounded-lg border border-white/10 sm:rounded-xl">
                <img
                  src={service.after}
                  alt={`${service.title} after`}
                  className="aspect-[4/3] w-full object-cover"
                  loading="lazy"
                />
              </div>
            </figure>
          </div>
        ) : (
          <figure>
            <figcaption className="section-label-light mb-2 sm:mb-3">Production</figcaption>
            <div className="relative overflow-hidden rounded-lg border border-white/10 sm:rounded-xl">
              <img
                src={fallbackImages[service.id] ?? `${IMG}/banner15.jpg`}
                alt={service.title}
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            </div>
          </figure>
        )}
      </div>
    </div>
  )
}
