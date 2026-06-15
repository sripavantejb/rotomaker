export const IMG = 'https://rotomaker.com/img'
export const CGFX_URL = 'https://thecgfx.com/'

export const NAV_LINKS = [
  { label: 'Home', href: '#' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
]

export const PORTFOLIO_NAV = [
  { label: 'Feature', href: '#portfolio', tab: 'feature' as const },
  { label: 'Commercial', href: '#portfolio', tab: 'commercial' as const },
  { label: 'Domestic', href: '#portfolio', tab: 'domestic' as const },
]

export const HERO_STATS = [
  { value: '1200+', label: 'Movies' },
  { value: '525K+', label: 'Shots' },
  { value: '475+', label: 'Clients' },
  { value: '23+', label: 'Countries' },
]

export const ABOUT_COPY = {
  lede: 'World-class VFX outsourcing for feature film, commercial, and television — delivered on schedule, at scale.',
  body: 'Rotomaker combines skilled artists with round-the-clock production infrastructure. For over a decade, studios worldwide have trusted us for rotoscoping, keying, matchmove, paint, and stereo conversion.',
}

export const SERVICES = [
  {
    id: 'roto',
    title: 'VFX Rotoscoping',
    description: `At Rotomaker LLC, there's really not one perfect shot but multiple shots all combined into one beautiful imagery. This is at the very core of VFX Rotoscoping — the main objective is to achieve beautiful sequences that appear fluid and eye-strain free.`,
    before: `${IMG}/Roto-Before.jpg`,
    after: `${IMG}/Roto-After.jpg`,
    icon: 'scan' as const,
  },
  {
    id: 'keying',
    title: 'Keying',
    description: `Rotomaker's keyers can add vigorous imagery to dull shots without straining production time. Outsourcing offers the best and quickest solution for adding fascinating effects to feature films or movie projects.`,
    before: `${IMG}/owel-befoe.jpg`,
    after: `${IMG}/owel-After.jpg`,
    icon: 'layers' as const,
  },
  {
    id: 'matchmove',
    title: 'Matchmove',
    description: `Matchmove is the 3D tracking of object motion providing raw shots for Set Extensions or CG Placement. Rotomaker's technicians provide CG artists with a coordinated system with a visible camera motion path to work with.`,
    before: `${IMG}/MM-Before.jpg`,
    after: `${IMG}/MM-After.jpg`,
    icon: 'move3d' as const,
  },
  {
    id: 'paint',
    title: 'VFX Paint',
    description: `VFX Paint is the process of removing tracking markers after the creation of masks around characters and objects. Rotomaker's technicians are armed with superb expertise for chroma-keying workflow on the VFX production pipeline.`,
    before: `${IMG}/Before-Paint.jpg`,
    after: `${IMG}/After-Paint.jpg`,
    icon: 'brush' as const,
  },
  {
    id: 'rig',
    title: 'Rig Removal',
    description: `One of the biggest works in VFX is the removal of unwanted elements in the film, otherwise known as wires or rig removal. Rotomaker's talented technicians are trained to deal with particular problems using multiple techniques.`,
    icon: 'film' as const,
  },
  {
    id: 'stereo',
    title: 'Commercial 2D to 3D Conversion',
    description: `Rotomaker offers both quality and cost in one single, absolutely affordable 3D Stereoscoping conversion package, individually tailor-made for each client's unique and specific needs.`,
    icon: 'box' as const,
  },
  {
    id: 'color',
    title: 'Colorization',
    description: `Breathe new life into black-and-white film collections by introducing vivid colors through colorization. Supports the best-in-class 6K, 4K, 2K, HD, and SD formats designed for today's screens.`,
    icon: 'palette' as const,
  },
  {
    id: 'cleanup',
    title: 'Clean Up',
    description: `With the advent of VFX outsourcing, more and more video producers are using companies like Rotomaker to enhance their products. Cleanup services are skillfully done by talented technicians providing high-quality feature films or movies.`,
    before: `${IMG}/Before-Paint-2.jpg`,
    after: `${IMG}/After-Paint-2.jpg`,
    icon: 'sparkles' as const,
  },
]

export const PORTFOLIO_TABS = [
  { id: 'home' as const, label: 'All Work' },
  { id: 'feature' as const, label: 'Feature' },
  { id: 'commercial' as const, label: 'Commercial' },
  { id: 'domestic' as const, label: 'Domestic' },
]

export const PORTFOLIO_GALLERIES = {
  home: Array.from({ length: 12 }, (_, i) => `${IMG}/p${i + 1}.jpg`),
  feature: Array.from({ length: 13 }, (_, i) => `${IMG}/feature/f${i + 1}.jpg`),
  commercial: Array.from({ length: 15 }, (_, i) => `${IMG}/commercial/c${i + 1}.jpg`),
  domestic: Array.from({ length: 16 }, (_, i) => `${IMG}/domestic/d${i + 1}.jpg`),
}

export const LOCATIONS = [
  {
    country: 'USA',
    address: '12915 Excalibur Dr, Corona CA 92880',
    image: `${IMG}/usa.jpg`,
  },
  {
    country: 'Canada',
    address: 'Suite 208-12830-80th Ave, Surrey, BC, V3W 3A8, Canada',
    image: `${IMG}/canada.jpg`,
  },
]

export const CONTACT = {
  heading: 'Have a bid you would like to discuss? Our team is ready to help.',
  emails: ['mike@rotomaker.com', 'info@rotomaker.com'],
  phones: ['+91 8811811811', '+1 213 308 6500'],
  banner: `${IMG}/contact.jpg`,
  cta: 'Call us for estimates or submit a bid — we respond within one business day.',
}

export const FOOTER_ABOUT_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Contact', href: '#contact' },
  { label: 'CG Services', href: CGFX_URL, external: true },
]

export const FOOTER_RESOURCE_LINKS = [
  { label: 'Feature Films', href: '#portfolio-feature' },
  { label: 'Commercial', href: '#portfolio-commercial' },
  { label: 'Domestic', href: '#portfolio-domestic' },
  { label: 'VFX Rotoscoping', href: '#services' },
  { label: 'Keying & Matchmove', href: '#services' },
  { label: 'Stereo Conversion', href: '#services' },
]

export const FOOTER_SOCIAL = [
  { label: 'Email', href: 'mailto:info@rotomaker.com', icon: 'mail' as const },
  { label: 'Website', href: 'https://rotomaker.com', icon: 'globe' as const, external: true },
  { label: 'CG Services', href: CGFX_URL, icon: 'external' as const, external: true },
]
