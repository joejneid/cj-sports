'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { gsap, ScrollTrigger, animate, ease } from '../lib/gsap'
import { motion } from '../lib/tokens'
import siteContent from '../content/site.json'

/* ── Map brand id to featured product + rim tint ── */
const brandTints = {
  nike: 'rgba(255, 255, 255, 0.06)',
  puma: 'rgba(200, 200, 200, 0.05)',
  adidas: 'rgba(230, 230, 230, 0.05)',
}

const brands = siteContent.brands.map((brand) => {
  /* Pick the first sneaker product for this brand as the featured item */
  const featured = siteContent.products.find(
    (p) => p.brand === brand.name && p.category === 'Sneakers'
  ) || siteContent.products.find((p) => p.brand === brand.name)

  return {
    ...brand,
    tint: brandTints[brand.id] || 'rgba(255,255,255,0.04)',
    featured: featured
      ? {
          name: featured.name,
          price: typeof featured.price === 'number'
            ? `$${featured.price.toFixed(2)}`
            : featured.price,
          image: featured.image,
          badge: featured.badge,
        }
      : null,
  }
})

export default function SignatureMoment() {
  const sectionRef = useRef(null)
  const trackRef = useRef(null)
  const strobeRef = useRef(null)
  const dotsRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const section = sectionRef.current
    const track = trackRef.current
    const strobe = strobeRef.current
    if (!section || !track || !strobe) return

    const ctx = gsap.context(() => {
      const stages = track.querySelectorAll('.arena-stage')
      const dotEls = dotsRef.current?.querySelectorAll('.arena-dot')

      /* ── Master timeline pinned to scroll ── */
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=250%',
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          onUpdate: (self) => {
            const p = self.progress
            const idx = p < 0.33 ? 0 : p < 0.66 ? 1 : 2
            setActiveIndex(idx)
          },
        },
      })

      /* ── Stage 0 (Nike) is visible at start ── */
      gsap.set(stages[0], { opacity: 1, x: '0%' })
      gsap.set(stages[1], { opacity: 0, x: '100%' })
      gsap.set(stages[2], { opacity: 0, x: '100%' })
      gsap.set(strobe, { opacity: 0 })

      /* ── Transition 1: Nike → Puma ── */
      tl.to(strobe, {
        opacity: 0.8,
        duration: 0.02,
        ease: 'none',
      }, 0.3)
      tl.to(strobe, {
        opacity: 0,
        duration: 0.03,
        ease: 'none',
      }, 0.32)

      tl.to(stages[0], {
        x: '-100%',
        opacity: 0,
        duration: 0.15,
        ease: ease.sharp,
      }, 0.3)
      tl.to(stages[1], {
        x: '0%',
        opacity: 1,
        duration: 0.15,
        ease: ease.sharp,
      }, 0.33)

      /* ── Transition 2: Puma → Adidas ── */
      tl.to(strobe, {
        opacity: 0.8,
        duration: 0.02,
        ease: 'none',
      }, 0.63)
      tl.to(strobe, {
        opacity: 0,
        duration: 0.03,
        ease: 'none',
      }, 0.65)

      tl.to(stages[1], {
        x: '-100%',
        opacity: 0,
        duration: 0.15,
        ease: ease.sharp,
      }, 0.63)
      tl.to(stages[2], {
        x: '0%',
        opacity: 1,
        duration: 0.15,
        ease: ease.sharp,
      }, 0.66)

      /* ── Dot progress sync ── */
      if (dotEls?.length) {
        tl.to({}, {
          duration: 1,
          onUpdate: function () {
            const p = this.progress()
            dotEls.forEach((dot, i) => {
              const isActive =
                (p < 0.33 && i === 0) ||
                (p >= 0.33 && p < 0.66 && i === 1) ||
                (p >= 0.66 && i === 2)
              dot.style.opacity = isActive ? '1' : '0.3'
              dot.style.width = isActive ? '32px' : '8px'
            })
          },
        }, 0)
      }

      animate(tl)
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      aria-label="Product Arena — Signature moment"
      style={{
        position: 'relative',
        width: '100%',
        height: '100vh',
        overflow: 'hidden',
        backgroundColor: 'var(--color-dominant)',
      }}
    >
      {/* ── Strobe flash overlay ── */}
      <div
        ref={strobeRef}
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 20,
          backgroundColor: 'var(--color-highlight)',
          pointerEvents: 'none',
          opacity: 0,
          willChange: 'opacity',
        }}
      />

      {/* ── Stage track ── */}
      <div
        ref={trackRef}
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
        }}
      >
        {brands.map((brand) => (
          <article
            key={brand.id}
            className="arena-stage"
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 'clamp(1.5rem, 3vh, 3rem)',
              willChange: 'transform, opacity',
            }}
          >
            {/* ── Rim lighting background ── */}
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: '60vmin',
                height: '60vmin',
                borderRadius: '50%',
                background: `radial-gradient(circle at center, ${brand.tint} 0%, transparent 70%)`,
                filter: 'blur(60px)',
                pointerEvents: 'none',
              }}
            />

            {/* ── Brand name ── */}
            <span
              style={{
                position: 'relative',
                zIndex: 2,
                fontFamily: 'var(--font-heading)',
                fontWeight: 700,
                fontSize: 'clamp(0.75rem, 1.2vw, 1rem)',
                letterSpacing: '0.3em',
                textTransform: 'uppercase',
                color: 'var(--color-text-secondary)',
              }}
            >
              {brand.name}
            </span>

            {/* ── Product card ── */}
            {brand.featured && (
              <div
                data-cursor="product"
                style={{
                  position: 'relative',
                  zIndex: 2,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 'clamp(1rem, 2vh, 2rem)',
                  padding: 'clamp(1.5rem, 3vw, 3rem)',
                  backgroundColor: 'var(--color-surface)',
                  borderRadius: '4px',
                  border: '1px solid rgba(255,255,255,0.04)',
                  maxWidth: '380px',
                  width: '90vw',
                }}
              >
                {brand.featured.badge && (
                  <span
                    style={{
                      position: 'absolute',
                      top: '1rem',
                      right: '1rem',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.625rem',
                      letterSpacing: '0.15em',
                      textTransform: 'uppercase',
                      color: 'var(--color-dominant)',
                      backgroundColor: 'var(--color-accent)',
                      padding: '0.25rem 0.5rem',
                    }}
                  >
                    {brand.featured.badge}
                  </span>
                )}

                <div
                  style={{
                    position: 'relative',
                    width: 'clamp(200px, 28vw, 320px)',
                    height: 'clamp(200px, 28vw, 320px)',
                  }}
                >
                  <Image
                    src={brand.featured.image}
                    alt={`${brand.name} ${brand.featured.name}`}
                    fill
                    sizes="(max-width: 768px) 80vw, 28vw"
                    style={{ objectFit: 'contain' }}
                  />
                </div>

                <h3
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontWeight: 700,
                    fontSize: 'clamp(1.25rem, 2.5vw, 2rem)',
                    color: 'var(--color-highlight)',
                    textTransform: 'uppercase',
                    letterSpacing: '-0.01em',
                    textAlign: 'center',
                  }}
                >
                  {brand.featured.name}
                </h3>

                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 'clamp(1rem, 1.8vw, 1.5rem)',
                    color: 'var(--color-accent)',
                    letterSpacing: '0.05em',
                  }}
                >
                  {brand.featured.price}
                </span>

                <button
                  aria-label={`Shop ${brand.featured.name} from ${brand.name}`}
                  data-cursor="product"
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontWeight: 500,
                    fontSize: '0.75rem',
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    color: 'var(--color-dominant)',
                    backgroundColor: 'var(--color-highlight)',
                    border: 'none',
                    padding: '0.75rem 2rem',
                    marginTop: '0.5rem',
                  }}
                >
                  SHOP NOW
                </button>
              </div>
            )}

            {/* ── Brand tagline ── */}
            <span
              style={{
                position: 'relative',
                zIndex: 2,
                fontFamily: 'var(--font-body)',
                fontWeight: 300,
                fontSize: 'clamp(0.75rem, 1.2vw, 0.875rem)',
                color: 'var(--color-text-secondary)',
                fontStyle: 'italic',
                letterSpacing: '0.05em',
              }}
            >
              {brand.tagline}
            </span>
          </article>
        ))}
      </div>

      {/* ── Progress dots ── */}
      <nav
        ref={dotsRef}
        aria-label="Brand navigation"
        style={{
          position: 'absolute',
          bottom: 'clamp(1.5rem, 4vh, 3rem)',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 10,
          display: 'flex',
          gap: '12px',
          alignItems: 'center',
        }}
      >
        {brands.map((brand, i) => (
          <div
            key={brand.id}
            className="arena-dot"
            aria-label={`${brand.name} ${i === activeIndex ? '(active)' : ''}`}
            style={{
              width: i === 0 ? '32px' : '8px',
              height: '3px',
              backgroundColor: 'var(--color-highlight)',
              borderRadius: '2px',
              opacity: i === 0 ? 1 : 0.3,
              transition: 'width 0.3s ease, opacity 0.3s ease',
            }}
          />
        ))}
      </nav>
    </section>
  )
}
