'use client'

import { SplineScene } from "@/components/ui/splite";
import { Card } from "@/components/ui/card"
import { Spotlight } from "@/components/ui/spotlight"

export function SplineSceneBasic() {
  return (
    <Card className="relative w-full min-h-screen overflow-hidden bg-white rounded-none border-0 shadow-none dark:bg-black">
      <Spotlight
        className="-top-40 left-0 md:left-60 md:-top-20"
        fill="white"
      />

      {/* Robot on the right (smaller, centered on mobile) */}
      <div className="absolute inset-0 flex items-center justify-center md:inset-y-0 md:left-auto md:right-0 md:w-1/2" aria-hidden="true">
        <SplineScene
          scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
          className="h-full w-full scale-[0.8] md:scale-100"
        />
      </div>

      {/* Poster on the left (robot on the right) */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 flex w-full items-center justify-center p-6 md:w-1/2">
        <div className="flex w-full max-w-xl flex-col items-center gap-3 py-8 text-center">
          <div className="ribbon mb-2 px-10 py-2 shadow-lg">
            <span className="font-poppins text-sm font-bold tracking-widest text-white md:text-base">
              YOU&apos;RE INVITED TO
            </span>
          </div>

          <h2 className="font-poppins px-4 text-xl font-extrabold leading-tight text-[#0E2A52] md:text-3xl">
            MOHAMED SATHAK
          </h2>
          <h3 className="font-poppins -mt-2 px-4 text-base font-bold leading-tight text-[#0E2A52] md:text-xl">
            COLLEGE OF ARTS AND SCIENCE
          </h3>

          <div className="mt-2 flex flex-col items-center leading-[0.85]">
            <h1 className="font-brush text-navy -rotate-2 text-6xl tracking-wide md:text-8xl">
              FRESHERS
            </h1>
            <h1 className="font-brush text-red -mt-2 rotate-1 text-6xl tracking-wide md:-mt-4 md:text-8xl">
              DAY
            </h1>
          </div>

          <p className="font-poppins mt-1 px-4 text-base font-semibold tracking-wide text-[#0E2A52] md:text-xl">
            By PG Department of Computer Applications
          </p>

          <div className="ribbon mt-4 px-8 py-2 shadow-lg">
            <span className="font-poppins text-xs font-semibold tracking-wide text-white md:text-base">
              A NEW BEGINNING, A BRIGHT FUTURE!
            </span>
          </div>

          <div className="star mt-3 flex gap-3 text-2xl md:text-3xl">
            <span>&#9733;</span>
            <span>&#9733;</span>
            <span>&#9733;</span>
          </div>
        </div>
      </div>

      {/* Legibility scrims — pointer-events-none so the canvas keeps cursor tracking */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.5),transparent_70%)] md:bg-[radial-gradient(ellipse_at_left,rgba(0,0,0,0.6),transparent_60%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-white to-transparent dark:from-[#07101f]"
        aria-hidden="true"
      />
    </Card>
  )
}

const Main = () => {
  return <SplineSceneBasic />;
};

export { Main };