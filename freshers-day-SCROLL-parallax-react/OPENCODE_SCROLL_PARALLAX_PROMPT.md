Create a responsive React + TypeScript + Tailwind CSS website from the supplied Freshers Day poster.

IMPORTANT: THIS IS A SCROLL-BASED PARALLAX WEBSITE.

Do NOT make the main effect mouse-hover parallax.
Do NOT make the effect depend on moving the mouse.

The user must be able to SCROLL DOWN and see the individual poster layers move at different speeds, producing a strong cinematic depth/parallax effect.

TECH STACK:
- React
- TypeScript
- Vite
- Tailwind CSS
- Framer Motion
- lucide-react

Use the existing assets in public/assets:

01-background.png
02-logos-header.png
03-freshers-title.png
04-side-panels.png
05-center-quote.png
06-warm-glow.png
07-campus.png
08-person.png
09-bottom-crowd.png

Do NOT flatten these images into one poster.

LAYERS:
1. background depth 0.08
2. header depth 0.16
3. Freshers title depth 0.28
4. side panels depth 0.38
5. center message depth 0.50
6. glow depth 0.58
7. campus depth 0.68
8. student depth 0.86
9. bottom crowd depth 1.00

SCROLL BEHAVIOR:

Use Framer Motion useScroll() with a ref around the poster/parallax section.

As the user scrolls down:
- background moves slowly
- header moves slightly faster
- title moves faster
- side panels move faster
- center content moves faster
- glow moves smoothly
- campus moves faster
- student moves strongly
- foreground crowd moves the fastest

Example concept:

const { scrollYProgress } = useScroll({
  target: posterRef,
  offset: ["start end", "end start"]
})

For every layer use useTransform():

const y = useTransform(
  scrollYProgress,
  [0, 0.5, 1],
  [startPosition, middlePosition, endPosition]
)

Then animate the layer using motion.img.

Use different ranges for each depth.

The effect should be obvious while scrolling but still elegant.

POSTER POSITION:

Make the poster container sticky on desktop:

top: approximately 7vh

This allows the poster to remain visible while the surrounding page scrolls.

On smaller screens, use normal positioning if sticky creates layout issues.

The poster must maintain 1024:1536 aspect ratio.

Do not stretch the poster.

3D:

Add subtle scroll-driven rotateX / rotateY / scale to the complete poster.

Do not overdo the 3D effect.

PAGE STRUCTURE:

SECTION 1:
Hero introduction.

Include:
"Freshers 2026"

Headline similar to:
"Scroll into the celebration."

Description explaining that scrolling reveals the layered poster.

CTA:
"Start scrolling"

EVENT INFO:
Date: 18.08.2026
Time: 2:00 PM
Venue: Auditorium

SECTION 2:
The scroll parallax poster.

The poster should be the visual centerpiece.

SECTION 3:
Continue the page after the poster with a simple premium event section so the user has a reason to continue scrolling.

Responsive:

320px–480px:
- single column
- poster width around 92vw
- smooth scrolling
- no horizontal overflow

481px–767px:
- single column

768px–1023px:
- tablet optimized

1024px and above:
- two-column cinematic hero
- sticky parallax poster

ACCESSIBILITY:
- respect prefers-reduced-motion
- disable/reduce scroll transforms when reduced motion is enabled
- decorative layers should use aria-hidden
- buttons and links must be keyboard accessible

CODE STRUCTURE:

Create:

App.tsx
ParallaxPoster.tsx
ParallaxLayer.tsx
EventInfoCard.tsx

Keep the layers in a typed array:

type Layer = {
  src: string
  depth: number
  name: string
  startY: number
  endY: number
}

Do not duplicate nine separate animation implementations.

IMPORTANT:
The primary interaction is SCROLL.

The final experience should feel like a cinematic poster that separates into depth layers as the user scrolls down.

Run:

npm install
npm run build

Fix all TypeScript/Vite/Tailwind/build errors before finishing.
