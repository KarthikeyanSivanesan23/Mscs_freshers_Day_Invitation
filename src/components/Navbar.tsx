import { motion, useScroll, useTransform } from 'framer-motion'

export function Navbar() {
  const { scrollYProgress } = useScroll()
  const opacity = useTransform(scrollYProgress, [0, 0.15], [1, 0])
  const pointerEvents = useTransform(opacity, (v) => (v === 0 ? 'none' : 'auto'))

  return (
    <motion.header
      style={{ opacity, pointerEvents }}
      className="fixed inset-x-0 top-0 z-40 flex h-28 items-center justify-center overflow-hidden border-b border-slate-200/60 bg-white/50 backdrop-blur-md dark:border-white/10 dark:bg-[#07101f]/50"
    >
      <img
        src="/assets/mscs logo.png"
        alt="College logo"
        className="h-full w-full object-fill md:h-auto md:max-h-28 md:w-auto md:object-contain"
      />
    </motion.header>
  )
}
