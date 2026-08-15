import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'

const START_SCALE = 1.4
const END_SCALE = 0

const IMAGE_SPRING = { stiffness: 90, damping: 22, mass: 0.5 } as const

export function OverallChampions() {
  const sectionRef = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  const scaleRaw = useTransform(scrollYProgress, [0, 1], [START_SCALE, END_SCALE])
  const scale = useSpring(scaleRaw, IMAGE_SPRING)

  const scrollOpacity = useTransform(scrollYProgress, [0, 0.3], [0.8, 0])

  return (
    <>
      <section className="bg-white py-24 text-center sm:py-32">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 40 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="mx-auto max-w-4xl px-4"
        >
          <p className="text-xs font-semibold uppercase tracking-[7px] text-black/60 sm:text-sm">
            Celebrating Excellence
          </p>
          <h2 className="mt-4 text-3xl font-black uppercase leading-[0.95] tracking-tight text-black sm:text-5xl md:text-6xl">
            <span className="block">Overall</span>
            <span className="block">College</span>
            <span className="block">Champions</span>
          </h2>
        </motion.div>
      </section>

      <section
        ref={sectionRef}
        className="relative md:h-[170vh]"
        aria-label="Overall College Champions image"
      >
        <div className="md:sticky md:top-0 md:h-screen md:w-full md:overflow-hidden md:bg-black">
          <motion.img
            src="/assets/overall.jpeg"
            alt="Overall College Champions"
            className="block h-auto w-full md:absolute md:inset-0 md:h-full md:object-cover"
            style={reduceMotion ? undefined : { scale }}
          />

          <div
            className="pointer-events-none absolute inset-0 hidden md:block"
            style={{
              background:
                'linear-gradient(to bottom, transparent 50%, rgba(0, 0, 0, 0.45) 100%)',
            }}
            aria-hidden="true"
          />

          <motion.div
            style={reduceMotion ? undefined : { opacity: scrollOpacity }}
            className="absolute bottom-[30px] left-1/2 hidden -translate-x-1/2 text-center uppercase md:block"
            aria-hidden="true"
          >
            <p className="text-[11px] tracking-[4px] text-white/80">Scroll</p>
            <div className="mx-auto mt-2.5 h-10 w-px bg-white" />
          </motion.div>
        </div>
      </section>
    </>
  )
}
