Build a production-quality responsive Freshers Day parallax landing page from the supplied poster assets.

STACK
- React + TypeScript + Vite
- Tailwind CSS
- Framer Motion
- lucide-react

USE THESE EXACT ASSETS IN public/assets:
01-background.png
02-logos-header.png
03-freshers-title.png
04-side-panels.png
05-center-quote.png
06-warm-glow.png
07-campus.png
08-person.png
09-bottom-crowd.png

Do NOT use the original poster as the main flat image. The numbered PNGs must be stacked as individual parallax layers.

DESIGN
- Cinematic, premium, college-event landing page.
- Desktop: two-column hero. Left = short intro + CTA + event details. Right = poster.
- Mobile/tablet: single-column layout with poster centered and content underneath.
- Preserve poster aspect ratio 1024:1536; never stretch.
- Use a dark navy background, warm amber highlights, subtle glass cards, and soft radial glows.
- Keep the original poster typography and artwork untouched because the PNGs are the source of truth.

PARALLAX
- Background depth 0.08
- Header 0.16
- Freshers title 0.28
- Side panels 0.38
- Center message 0.50
- Glow 0.58
- Campus 0.68
- Student 0.86
- Foreground 1.00
- Mouse movement should move foreground layers more than background layers.
- Add a very subtle 3D tilt to the poster.
- Smooth movement using Framer Motion springs.
- Add a Parallax ON/OFF button.
- Respect prefers-reduced-motion. On touch devices, use gentle static depth and do not require drag gestures.

RESPONSIVE
- 320–480px: single column, poster about 92vw.
- 481–767px: single column.
- 768–1023px: tablet layout.
- 1024px+: two-column cinematic layout.
- No horizontal overflow.
- Buttons at least comfortable touch size.
- Poster must remain readable and centered.

EVENT DATA
Date: 18.08.2026
Time: 2:00 PM
Venue: Auditorium

ACCESSIBILITY/CODE QUALITY
- Strong TypeScript types.
- Components: App, ParallaxPoster, ParallaxLayer, EventInfoCard.
- Store layers in a typed array with depth values.
- Decorative layers should be aria-hidden.
- Avoid giant inline CSS.
- Run npm install and npm run build and fix all TypeScript/build errors.
- Do not invent logos, event information, or poster text.
