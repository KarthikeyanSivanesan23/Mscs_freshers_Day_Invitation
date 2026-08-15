import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { POSTER_LAYERS } from '../lib/layers'
import { ParallaxLayer } from './ParallaxLayer'

const POSTER_SPRING = { stiffness: 90, damping: 22, mass: 0.5 } as const

export function ParallaxPoster() {
  const sectionRef = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const posterY = useTransform(scrollYProgress, [0, 0.5, 1], [50, 0, -50])
  const rotateX = useTransform(scrollYProgress, [0, 0.5, 1], [1.2, 0, -1.2])
  const rotateY = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 0, -0.8])
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.02, 1])
  const springY = useSpring(posterY, POSTER_SPRING)

  return (
    <section
      ref={sectionRef}
      className="relative h-[180vh] lg:h-[300vh]"
      aria-label="Freshers Day layered parallax poster"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <motion.div
          className="poster-stage absolute inset-0 flex items-center justify-center"
          style={reduceMotion ? undefined : { y: springY, rotateX, rotateY, scale }}
        >
          <div className="hero-canvas">
            {POSTER_LAYERS.map((layer, index) => (
              <ParallaxLayer
                key={layer.name}
                layer={layer}
                progress={scrollYProgress}
                index={index}
              />
            ))}
          </div>
        </motion.div>

        <div className="poster-layer grain z-30" aria-hidden="true" />
        <div
          className="pointer-events-none absolute inset-x-0 top-0 z-30 h-40 bg-gradient-to-b from-white/80 to-transparent dark:from-[#07101f]/80"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-32 bg-gradient-to-t from-white/90 to-transparent dark:from-[#07101f]/90"
          aria-hidden="true"
        />
      </div>
    </section>
  )
}