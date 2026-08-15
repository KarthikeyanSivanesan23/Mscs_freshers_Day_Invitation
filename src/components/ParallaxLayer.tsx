import { motion, useReducedMotion, useSpring, useTransform, type MotionValue } from 'framer-motion'
import {
  LAYER_ALTS,
  LAYER_SCALE_END,
  LAYER_SCALE_MID,
  LAYER_SCALE_START,
  LAYER_SPRING,
  type Layer,
} from '../lib/layers'

type ParallaxLayerProps = {
  layer: Layer
  progress: MotionValue<number>
  index: number
}

export function ParallaxLayer({ layer, progress, index }: ParallaxLayerProps) {
  const reduceMotion = useReducedMotion()

  const yRaw = useTransform(progress, [0, 0.55, 1], [layer.startY, layer.endY * 0.45, layer.endY])
  const y = useSpring(yRaw, LAYER_SPRING)

  const scale = useTransform(
    progress,
    [0, 0.55, 1],
    [LAYER_SCALE_START, LAYER_SCALE_MID, LAYER_SCALE_END],
  )

  const opacity = useTransform(progress, [0, 0.72, 1], [1, 1, index === 0 ? 0.92 : 1])

  const alt = LAYER_ALTS[layer.name] ?? ''
  const decorative = alt === ''

  return (
    <motion.img
      src={layer.src}
      alt={alt}
      aria-hidden={decorative}
      draggable={false}
      className="poster-layer"
      style={reduceMotion ? { zIndex: index } : { y, scale, opacity, zIndex: index }}
    />
  )
}