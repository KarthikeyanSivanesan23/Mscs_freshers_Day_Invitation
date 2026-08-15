import { Download } from 'lucide-react'
import { SplineSceneBasic } from './components/ui/demo'
import { ParallaxPoster } from './components/ParallaxPoster'
import { EventInfoCard } from './components/EventInfoCard'
import { OverallChampions } from './components/OverallChampions'
import { CardCarousel } from './components/CardCarousel'
import { Navbar } from './components/Navbar'
import { ThemeToggle } from './components/ThemeToggle'
import { EVENT_INFO } from './lib/event'

export default function App() {
  return (
    <main className="min-h-screen overflow-x-clip bg-white text-slate-900 dark:bg-[#07101f] dark:text-white">
      <Navbar />
      <ThemeToggle />

      <section aria-label="Welcome">
        <SplineSceneBasic />
      </section>

      <ParallaxPoster />

      <section aria-label="Event details" className="relative px-5 py-10 sm:px-8">
        <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="absolute left-1/2 top-0 h-[24rem] w-[36rem] -translate-x-1/2 rounded-full bg-amber-400/10 blur-3xl" />
        </div>

        <div className="relative z-10 mx-auto max-w-3xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-amber-500 dark:text-amber-300">
            Event details
          </span>

          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
            {EVENT_INFO.map((item) => (
              <EventInfoCard
                key={item.label}
                icon={item.icon}
                label={item.label}
                value={item.value}
              />
            ))}
          </div>
        </div>
      </section>

      <OverallChampions />

      <CardCarousel />

      <div className="flex justify-center bg-white py-6 dark:bg-[#07101f]">
        <a
          href="/assets/invitation.jpeg"
          download="Freshers-Day-Invitation.jpeg"
          className="inline-flex items-center gap-2 rounded-full bg-[#0E2A52] px-6 py-2.5 text-sm font-bold tracking-wide text-white shadow-lg transition-colors hover:bg-[#123f63] dark:bg-amber-300 dark:text-[#07101f] dark:hover:bg-amber-400"
        >
          <Download size={16} aria-hidden="true" />
          Download Invitation
        </a>
      </div>

      <footer className="border-t border-slate-200 bg-white py-6 text-center dark:border-white/10 dark:bg-[#07101f]">
        <p className="text-sm font-semibold tracking-wide text-slate-600 dark:text-white/70">
          <span aria-hidden="true" className="text-amber-500 dark:text-amber-300">✦</span>{' '}
          <a
            href="https://www.instagram.com/karthikingorton/?hl=en"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-amber-500 dark:hover:text-amber-300"
          >
            Created by Karthikeyan S
          </a>
          <span className="mx-2 text-slate-300 dark:text-white/20">|</span>
          Programmer
        </p>
      </footer>
    </main>
  )
}