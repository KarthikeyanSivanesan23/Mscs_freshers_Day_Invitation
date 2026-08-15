export type Layer = {
  src: string
  depth: number
  name: string
  startY: number
  endY: number
}

export const POSTER_LAYERS: Layer[] = [
  { src: '/assets/01-background.png', depth: 0.08, name: 'background', startY: 0, endY: -12 },
  { src: '/assets/02-logos-header.png', depth: 0.16, name: 'logos-header', startY: 0, endY: -24 },
  { src: '/assets/03-freshers-title.png', depth: 0.28, name: 'freshers-title', startY: 0, endY: -38 },
  { src: '/assets/04-side-panels.png', depth: 0.38, name: 'side-panels', startY: 0, endY: -50 },
  { src: '/assets/05-center-quote.png', depth: 0.5, name: 'center-quote', startY: 0, endY: -62 },
  { src: '/assets/06-warm-glow.png', depth: 0.58, name: 'warm-glow', startY: 0, endY: -72 },
  { src: '/assets/07-campus.png', depth: 0.68, name: 'campus', startY: 0, endY: -80 },
  { src: '/assets/08-person.png', depth: 0.86, name: 'person', startY: 0, endY: -88 },
  { src: '/assets/09-bottom-crowd.png', depth: 1, name: 'bottom-crowd', startY: 0, endY: -95 },
]

export const LAYER_SCALE_START = 1.0
export const LAYER_SCALE_MID = 1.08
export const LAYER_SCALE_END = 1.16
export const LAYER_SPRING = { stiffness: 90, damping: 22, mass: 0.5 } as const

export const LAYER_ALTS: Partial<Record<Layer['name'], string>> = {
  background: 'Freshers Day poster background',
  'logos-header': 'Mohamed Sathak College of Arts and Science logos',
  'freshers-title': 'Freshers Day title artwork',
}