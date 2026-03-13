'use client'

import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger, animate, ease } from '../lib/gsap'
import { motion } from '../lib/tokens'
import siteContent from '../content/site.json'

const brands = siteContent.brands

const brandTints = {
  nike: 'rgba(255, 255, 255, 0.02)',
  puma: 'rgba(200, 200, 200, 0.02)',
  adidas: 'rgba(230, 230, 230, 0.02)',
}

export default function BrandUniverse() {
  const sectionRef = useRef(null)
  const stripsRef = useRef(null)

  useEffect(() => {
    const strips = stripsRef.current?.querySelectorAll('.brand-strip')
    if (!strips?.length) return

    const ctx = gsap.context(() => {
      strips.forEach((strip, i) => {
        const inner = strip.querySelector('.brand-strip-inner')
        const content = strip.querySelector('.brand-strip-content')

        /* ── Start as thin 2px line ── */
        gsap.set(strip, { height: '2px', overflow: 'hidden' })
        gsap.set(inner, { opacity: 0 })
        if (content) gsap.set(content, { opacity: 0, y: 20 })

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: strip,
            start: 'top 80%',
            end: 'top 30%',
            scrub: 1,
          },
        })

        /* ── Expand from 2px to full panel ── */
        tl.to(strip, {
          height: 'clamp(200px, 25vh, 300px)',
          duration: 0.6,
          ease: ease.smooth,
          delay: i * 0.15,
        })

        tl.to(
          inner,
          {
            opacity: 1,
            duration: 0.4,
            ease: ease.enter,
          },
          '-=0.3'
        )

        if (content) {
          tl.to(
            content,
            {
              opacity: 1,
              y: 0,
              duration: 0.4,
              ease: ease.enter,
            },
            '-=0.2'
          )
        }

        animate(tl)
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="brands"
      aria-label="Brand Universe"
      style={{
        position: 'relative',
        width: '100%',
        padding: 'clamp(4rem, 10vh, 8rem) 0',
        backgroundColor: 'var(--color-dominant)',
      }}
    >
      {/* ── Section heading ── */}
      <header
        style={{
          maxWidth: '1440px',
          margin: '0 auto',
          padding: '0 clamp(1rem, 3vw, 2rem)',
          marginBottom: 'clamp(2rem, 5vh, 4rem)',
        }}
      >
        <h2
          style={{
            fontFamily: 'var(--font-heading)',
            fontWeight: 700,
            fontSize: 'clamp(1.5rem, 3vw, 3rem)',
            color: 'var(--color-highlight)',
            textTransform: 'uppercase',
            letterSpacing: '-0.02em',
          }}
        >
          Brand Universe
        </h2>
      </header>

      {/* ── Brand strips ── */}
      <div
        ref={stripsRef}
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 'clamp(1rem, 2vh, 2rem)',
          maxWidth: '1440px',
          margin: '0 auto',
          padding: '0 clamp(1rem, 3vw, 2rem)',
        }}
      >
        {brands.map((brand) => (
          <div
            key={brand.id}
            className="brand-strip"
            style={{
              position: 'relative',
              width: '100%',
              height: '2px',
              backgroundColor: 'var(--color-neutral)',
              borderRadius: '2px',
              overflow: 'hidden',
            }}
          >
            {/* ── Tint overlay ── */}
            <div
              className="brand-strip-inner"
              aria-hidden="true"
              style={{
                position: 'absolute',
                inset: 0,
                backgroundColor: brandTints[brand.id] || 'transparent',
                opacity: 0,
              }}
            />

            {/* ── Brand content ── */}
            <div
              className="brand-strip-content"
              style={{
                position: 'relative',
                zIndex: 2,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                height: '100%',
                padding: 'clamp(1.5rem, 3vw, 3rem)',
                opacity: 0,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.5rem',
                }}
              >
                <h3
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontWeight: 700,
                    fontSize: 'clamp(1.5rem, 3vw, 2.5rem)',
                    color: 'var(--color-highlight)',
                    textTransform: 'uppercase',
                    letterSpacing: '-0.02em',
                  }}
                >
                  {brand.name}
                </h3>
                <p
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontWeight: 300,
                    fontSize: 'clamp(0.75rem, 1.2vw, 0.875rem)',
                    color: 'var(--color-text-secondary)',
                    maxWidth: '40ch',
                  }}
                >
                  {brand.tagline}
                </p>
              </div>

              <button
                aria-label={`Explore ${brand.name} collection`}
                data-cursor="product"
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontWeight: 500,
                  fontSize: '0.75rem',
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: 'var(--color-highlight)',
                  backgroundColor: 'transparent',
                  border: '1px solid var(--color-neutral)',
                  padding: '0.75rem 1.5rem',
                  whiteSpace: 'nowrap',
                }}
              >
                EXPLORE
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
