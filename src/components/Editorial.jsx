'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import { gsap, ScrollTrigger, animate, ease } from '../lib/gsap'
import { motion } from '../lib/tokens'
import siteContent from '../content/site.json'

const entries = siteContent.editorial

export default function Editorial() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const items = sectionRef.current?.querySelectorAll('.editorial-entry')
    if (!items?.length) return

    const ctx = gsap.context(() => {
      items.forEach((item) => {
        const img = item.querySelector('.editorial-img')
        const text = item.querySelector('.editorial-text')

        /* ── Parallax on image: slower scroll speed ── */
        if (img) {
          gsap.to(img, {
            y: -60,
            ease: 'none',
            scrollTrigger: {
              trigger: item,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1,
            },
          })
        }

        /* ── Text fade-in ── */
        if (text) {
          gsap.set(text, { opacity: 0, y: 40 })

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: item,
              start: 'top 70%',
              toggleActions: 'play none none reverse',
            },
          })

          tl.to(text, {
            opacity: 1,
            y: 0,
            duration: motion.duration.standard,
            ease: ease.enter,
          })

          animate(tl)
        }
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="editorial"
      aria-label="Editorial Lookbook"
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
          marginBottom: 'clamp(3rem, 6vh, 6rem)',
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
          Lookbook
        </h2>
      </header>

      {/* ── Editorial entries ── */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 'clamp(4rem, 8vh, 8rem)',
        }}
      >
        {entries.map((entry, i) => (
          <article
            key={entry.id}
            className="editorial-entry"
            style={{
              position: 'relative',
              width: '100%',
              minHeight: 'clamp(400px, 60vh, 700px)',
              overflow: 'hidden',
            }}
          >
            {/* ── Full-bleed image with parallax ── */}
            <div
              style={{
                position: 'absolute',
                inset: '-60px 0 0 0',
                overflow: 'hidden',
              }}
            >
              <div
                className="editorial-img"
                style={{
                  position: 'relative',
                  width: '100%',
                  height: 'calc(100% + 120px)',
                  willChange: 'transform',
                }}
              >
                <Image
                  src={entry.image}
                  alt={entry.headline}
                  fill
                  sizes="100vw"
                  style={{
                    objectFit: 'cover',
                    filter: 'brightness(0.4)',
                  }}
                />
              </div>
            </div>

            {/* ── Text overlay with mix-blend-mode ── */}
            <div
              className="editorial-text"
              style={{
                position: 'relative',
                zIndex: 2,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: i % 2 === 0 ? 'flex-end' : 'flex-start',
                alignItems: i % 2 === 0 ? 'flex-start' : 'flex-end',
                height: '100%',
                minHeight: 'clamp(400px, 60vh, 700px)',
                padding: 'clamp(2rem, 5vw, 6rem)',
                mixBlendMode: 'difference',
              }}
            >
              <div
                style={{
                  maxWidth: '500px',
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.625rem',
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    color: 'var(--color-accent)',
                    display: 'block',
                    marginBottom: '1rem',
                  }}
                >
                  {String(i + 1).padStart(2, '0')}
                </span>

                <h3
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontWeight: 700,
                    fontSize: 'clamp(1.5rem, 4vw, 3.5rem)',
                    color: 'var(--color-highlight)',
                    textTransform: 'uppercase',
                    letterSpacing: '-0.02em',
                    lineHeight: 1,
                    marginBottom: 'clamp(1rem, 2vh, 1.5rem)',
                  }}
                >
                  {entry.headline}
                </h3>

                <p
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontWeight: 300,
                    fontSize: 'clamp(0.875rem, 1.5vw, 1.125rem)',
                    color: 'var(--color-text-primary)',
                    lineHeight: 1.6,
                    maxWidth: '45ch',
                  }}
                >
                  {entry.body}
                </p>

                {entry.cta && (
                  <button
                    aria-label={entry.cta}
                    data-cursor="product"
                    style={{
                      fontFamily: 'var(--font-heading)',
                      fontWeight: 500,
                      fontSize: '0.75rem',
                      letterSpacing: '0.2em',
                      textTransform: 'uppercase',
                      color: 'var(--color-highlight)',
                      backgroundColor: 'transparent',
                      border: '1px solid var(--color-accent)',
                      padding: '0.75rem 1.5rem',
                      marginTop: 'clamp(1.5rem, 3vh, 2.5rem)',
                    }}
                  >
                    {entry.cta}
                  </button>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
