# Creative Concept — CJ-Sports
Forged: 2026-03-12

## The Concept
"CJ-Sports is built as a carbon-fiber chassis — every surface is engineered for speed, every interaction has the snap of a starting pistol, and the products emerge from darkness like athletes entering the arena under stadium lights."

## Why This Concept
CJ-Sports carries three of the world's most competitive athletic brands — Nike, Puma, Adidas. The site must feel as engineered and high-performance as the products it sells. Carbon fiber is the material metaphor: lightweight, impossibly strong, with a visible weave pattern that becomes the site's texture language. The dark theme isn't decorative — it's the darkness of the tunnel before an athlete steps into stadium floodlights. Every white element hits like a camera flash.

## Material Palette
| Role | Hex | Name |
|------|-----|------|
| Dominant | #050505 | void black — the darkness before the stadium lights |
| Surface | #0D0D0D | matte rubber — card backgrounds |
| Neutral | #1A1A1A | carbon weave — structural gray |
| Accent | #E8E8E8 | titanium white — stadium floodlight glare |
| Highlight | #FFFFFF | pure light — used surgically |
| Text Primary | #F0F0F0 | — |
| Text Secondary | #666666 | — |

## Typography
- **Headings:** Space Grotesk — 500, 700
- **Body:** Inter — 300, 400, 500
- **Data/Labels:** JetBrains Mono — 400
- **Display (Hero):** Space Grotesk — 700, all-caps, compressed tracking
- Google Fonts: Space Grotesk, Inter, JetBrains Mono (all available)

## Easing System
```js
export const ease = {
  enter: "power3.out",       // Standard entrance — athletic spring
  exit: "power2.in",         // Standard exit
  smooth: "power3.inOut",    // Signature transitions
  sharp: "expo.out",         // Snap moments — starting pistol
  slow: "power1.inOut",      // Atmospheric builds
  explosive: "back.out(1.4)", // Hero reveals — overshoot energy
  snap: "elastic.out(1, 0.5)", // Micro-interactions
}
```

## Scroll Journey

### Section 1 — HERO (1.5vh)
Full-screen split reveal. Left: 'NO DOUBTS / NO LIMITS' text scales from 200% to 100% with letter-stagger. Right: hero product fades up from pure black. CJ-Sports brushstroke logo draws on via SVG path animation.
**Character:** explosive → controlled
**Stops scroll:** No — draws user in

### Section 2 — BRAND MANIFESTO (1vh)
Single provocative statement fades in word-by-word on scroll. White text on void black. Each word lands with slight overshoot easing.
**Character:** confident + precise

### Section 3 — PRODUCT ARENA (2.5vh PIN) ★ SIGNATURE MOMENT
Pinned scroll. Three brand product stages (Nike / Puma / Adidas). Scroll-scrub controls horizontal carousel with dramatic rim lighting. Brand transitions use a 100ms strobe-flash blackout. Each brand zone has unique atmospheric texture.
**Character:** theatrical + immersive
**Stops scroll:** YES — this is where the jury takes the screenshot

### Section 4 — FEATURED DROPS (2vh)
Product cards enter in staggered grid. Each card: perspective 3D tilt on hover. Cards alternate entrance from left/right/center. Hover reveals quick-add CTA.
**Character:** rhythmic + tactile

### Section 5 — BRAND UNIVERSE (1.5vh)
Three horizontal brand strips (Nike/Puma/Adidas) expand on scroll from thin lines to full-width panels, each revealing brand imagery and tagline.
**Character:** expanding + powerful

### Section 6 — THE EDGE (1vh)
Numbered value propositions with left-border accent line drawing. Animated counters (brands, products, customers served).
**Character:** sharp + data-driven

### Section 7 — EDITORIAL / LOOKBOOK (1.5vh)
Full-bleed lifestyle imagery with parallax. Text overlays with mix-blend-mode: difference. Scroll-speed offset between layers.
**Character:** cinematic + atmospheric

### Section 8 — CONTACT / NEWSLETTER (0.5vh)
Clean fade-in. Email input with animated underline. Social links stagger entrance.
**Character:** minimal + direct

## Signature Stop-Scroll Moment
**Type:** Custom — Product Arena Carousel
**Description:** Three brand zones exist as floating product stages in a dark void. As the user scroll-scrubs, products rotate on invisible pedestals with dramatic CSS rim lighting. Each brand zone has its own micro-atmosphere. Brand transitions use a 100ms white strobe flash — like a camera flash at a runway show. No WebGL — pure CSS + GSAP for maximum performance.
**Technical approach:** GSAP ScrollTrigger pin (2.5vh). Three absolutely-positioned product stages. Scroll-scrub horizontal translateX + opacity crossfade. CSS radial-gradient rim lighting per stage. White flash overlay div (opacity 0→1→0 in 100ms).
**GSAP primitives:** ScrollTrigger.create, gsap.timeline, pin: true, scrub: 1, gsap.fromTo, gsap.to translateX

## Award Scoring Prediction
| Criterion | Predicted | Rationale |
|-----------|-----------|-----------|
| Design | 7.8 | Monochrome-extreme with surgical white accents. Carbon-fiber texture language. No stock patterns. |
| Usability | 7.2 | No WebGL blocking. Clear nav. Product-focused UX. Mobile-first. Sub-3s LCP. |
| Creativity | 7.6 | Product Arena strobe carousel is a signature the jury hasn't seen in e-commerce. Coherent concept. |
| Content | 7.3 | Brand manifesto, trust signals (3 premium brands), editorial lookbook. Stronger with real photos. |
| **Overall** | **7.48** | SOTM range — no criterion below 7.0, Creativity spike at 7.6 |
