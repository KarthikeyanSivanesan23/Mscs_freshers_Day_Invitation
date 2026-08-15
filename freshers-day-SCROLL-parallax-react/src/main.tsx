import React, { useRef } from "react";
import { createRoot } from "react-dom/client";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowDown, CalendarDays, Clock3, MapPin, Sparkles } from "lucide-react";
import "./index.css";

type Layer = {
  src: string;
  depth: number;
  name: string;
  startY: number;
  endY: number;
};

const layers: Layer[] = [
  { src: "/assets/01-background.png", depth: 0.08, name: "Background", startY: 0, endY: -30 },
  { src: "/assets/02-logos-header.png", depth: 0.16, name: "Header", startY: 0, endY: -80 },
  { src: "/assets/03-freshers-title.png", depth: 0.28, name: "Freshers title", startY: 0, endY: -150 },
  { src: "/assets/04-side-panels.png", depth: 0.38, name: "Side panels", startY: 0, endY: -210 },
  { src: "/assets/05-center-quote.png", depth: 0.50, name: "Center message", startY: 0, endY: -280 },
  { src: "/assets/06-warm-glow.png", depth: 0.58, name: "Glow", startY: 0, endY: -330 },
  { src: "/assets/07-campus.png", depth: 0.68, name: "Campus", startY: 0, endY: -390 },
  { src: "/assets/08-person.png", depth: 0.86, name: "Student", startY: 0, endY: -470 },
  { src: "/assets/09-bottom-crowd.png", depth: 1, name: "Foreground", startY: 0, endY: -560 },
];

function EventInfoCard({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-4 backdrop-blur-xl">
      <div className="mb-2 flex items-center gap-2 text-amber-300">
        {icon}
        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/45">
          {label}
        </span>
      </div>
      <div className="text-sm font-bold text-white">{value}</div>
    </div>
  );
}

function ScrollLayer({
  layer,
  progress,
  index,
}: {
  layer: Layer;
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
  index: number;
}) {
  const yRaw = useTransform(
    progress,
    [0, 0.55, 1],
    [layer.startY, layer.endY * 0.45, layer.endY],
  );
  const y = useSpring(yRaw, { stiffness: 90, damping: 22, mass: 0.5 });

  const scale = useTransform(
    progress,
    [0, 0.5, 1],
    [1 + layer.depth * 0.015, 1 + layer.depth * 0.035, 1 + layer.depth * 0.065],
  );

  const opacity = useTransform(
    progress,
    [0, 0.72, 1],
    [1, 1, index === 0 ? 0.92 : 1],
  );

  return (
    <motion.img
      src={layer.src}
      alt={index === 0 ? "Freshers Day poster background" : ""}
      aria-hidden={index !== 0}
      className="poster-layer"
      style={{ y, scale, opacity, zIndex: index }}
      draggable={false}
    />
  );
}

function ScrollParallaxPoster() {
  const posterRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: posterRef,
    offset: ["start end", "end start"],
  });

  const posterY = useTransform(scrollYProgress, [0, 0.5, 1], [70, 0, -70]);
  const rotateX = useTransform(scrollYProgress, [0, 0.5, 1], [4, 0, -4]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.94, 1, 0.94]);

  return (
    <motion.div
      ref={posterRef}
      className="poster-stage sticky top-[7vh] mx-auto aspect-[2/3] w-[92vw] max-w-[680px] overflow-hidden rounded-[28px] border border-white/15 bg-[#081a37] shadow-2xl shadow-black/50 md:w-full"
      style={{ y: posterY, rotateX, scale }}
    >
      {layers.map((layer, index) => (
        <ScrollLayer
          key={layer.src}
          layer={layer}
          progress={scrollYProgress}
          index={index}
        />
      ))}
      <div className="poster-layer grain z-30" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-40 h-32 bg-gradient-to-t from-black/50 to-transparent" />
    </motion.div>
  );
}

function App() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[#07101f] text-white">
      <section className="relative flex min-h-[92vh] items-center justify-center px-5 py-12 sm:px-8 lg:px-12">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -left-40 top-10 h-[28rem] w-[28rem] rounded-full bg-blue-600/15 blur-3xl" />
          <div className="absolute -right-40 bottom-0 h-[32rem] w-[32rem] rounded-full bg-amber-400/10 blur-3xl" />
        </div>

        <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[0.78fr_1.22fr]">
          <div className="text-center lg:text-left">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-bold uppercase tracking-[0.22em] text-amber-300 backdrop-blur">
              <Sparkles size={14} />
              Freshers 2026
            </div>

            <h1 className="text-5xl font-black leading-[0.92] tracking-tight sm:text-6xl lg:text-7xl">
              Scroll into
              <span className="block text-amber-300">the celebration.</span>
            </h1>

            <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-white/60 sm:text-lg lg:mx-0">
              Scroll down and watch each poster layer move at a different speed,
              creating a deep cinematic parallax reveal.
            </p>

            <a
              href="#poster"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-amber-300 px-6 py-3.5 text-sm font-extrabold text-[#07101f] transition hover:-translate-y-0.5 hover:bg-amber-200"
            >
              Start scrolling
              <ArrowDown size={17} />
            </a>

            <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
              <EventInfoCard icon={<CalendarDays size={18} />} label="Date" value="18.08.2026" />
              <EventInfoCard icon={<Clock3 size={18} />} label="Time" value="2:00 PM" />
              <EventInfoCard icon={<MapPin size={18} />} label="Venue" value="Auditorium" />
            </div>
          </div>

          <div id="poster" className="relative">
            <ScrollParallaxPoster />
            <div className="mt-5 text-center text-xs font-medium uppercase tracking-[0.18em] text-white/30">
              Keep scrolling · layers move at different speeds
            </div>
          </div>
        </div>
      </section>

      <section className="relative min-h-[85vh] px-5 py-24 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.3em] text-amber-300">
            A new beginning
          </span>
          <h2 className="mt-4 text-4xl font-black tracking-tight sm:text-6xl">
            New friends. New experiences. New memories.
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-white/50 sm:text-lg">
            The page continues after the poster so the scroll interaction feels
            intentional rather than ending immediately after the hero.
          </p>
        </div>
      </section>
    </main>
  );
}

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
