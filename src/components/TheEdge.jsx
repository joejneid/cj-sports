'use client'

import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger, animate, ease } from '../lib/gsap'
import { motion } from '../lib/tokens'
import siteContent from '../content/site.json'

const edgeData = siteContent.edge

export default function TheEdge() {
  const sectionRef = useRef(null)
  const accentLineRef = useRef(null)
  const cardsRef = useRef(null)

  useEffect(() => {
    const cards = cardsRef.current?.querySelectorAll('.edge-card')
    const accentLine = accentLineRef.current
    if (!cards?.length || !accentLine) return

    const ctx = gsap.context(() => {
      /* ── Accent line draws down on scroll ── */
      gsap.set(accentLine, { scaleY: 0, transformOrigin: 'top center' })

      const lineTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          end: 'bottom 40%',
          scrub: 1,
        },
      })

      lineTl.to(accentLine, {
        scaleY: 1,
        duration: 1,
        ease: 'none',
      })

      animate(lineTl)

      /* ── Cards entrance + counter animation ── */
      cards.forEach((card, i) => {
        const counterEl = card.querySelector('.edge-counter')
        const targetValue = parseInt(counterEl?.dataset.target || '0', 10)
        const suffix = counterEl?.dataset.suffix || ''

        gsap.set(card, { opacity: 0, x: -30 })

        const cardTl = gsap.timeline({
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        })

        /* ── Card entrance ── */
        cardTl.to(card, {
          opacity: 1,
          x: 0,
          duration: motion.duration.standard,
          ease: ease.enter,
          delay: i * motion.stagger.slow,
        })

        /* ── Animated counter ── */
        if (counterEl && targetValue > 0) {
          const counter = { val: 0 }
          cardTl.to(
            counter,
            {
              val: targetValue,
              duration: motion.duration.slow,
              ease: ease.sharp,
              onUpdate: () => {
                counterEl.textContent = Math.round(counter.val) + suffix
              },
            },
            '-=0.4'
          )
        }

        animate(cardTl)
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="the-edge"
      aria-label="The CJ-Sports Edge"
      style={{
        position: 'relative',
        width: '100%',
        padding: 'clamp(4rem, 10vh, 8rem) clamp(1rem, 3vw, 2rem)',
        backgroundColor: 'var(--color-dominant)',
      }}
    >
      <div
        style={{
          maxWidth: '1440px',
          margin: '0 auto',
          display: 'flex',
          gap: 'clamp(2rem, 4vw, 4rem)',
        }}
      >
        {/* ── Left accent line ── */}
        <div
          style={{
            position: 'relative',
            width: '2px',
            flexShrink: 0,
            display: 'flex',
          }}
        >
          <div
            ref={accentLineRef}
            style={{
              width: '2px',
              height: '100%',
              backgroundColor: 'var(--color-accent)',
              willChange: 'transform',
            }}
          />
        </div>

        {/* ── Content column ── */}
        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            gap: 'clamp(2rem, 4vh, 4rem)',
          }}
        >
          {/* ── Heading ── */}
          <header>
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
              {edgeData.headline}
            </h2>
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontWeight: 300,
                fontSize: 'clamp(0.875rem, 1.5vw, 1.125rem)',
                color: 'var(--color-text-secondary)',
                marginTop: '0.5rem',
                maxWidth: '50ch',
              }}
            >
              {edgeData.subline}
            </p>
          </header>

          {/* ── Value proposition cards ── */}
          <div
            ref={cardsRef}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 280px), 1fr))',
              gap: 'clamp(1.5rem, 3vw, 2.5rem)',
            }}
          >
            {edgeData.values.map((item) => (
              <article
                key={item.id}
                className="edge-card"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.75rem',
                  willChange: 'transform, opacity',
                }}
              >
                {/* ── Counter ── */}
                <span
                  className="edge-counter"
                  data-target={item.counter.value}
                  data-suffix={item.counter.suffix}
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontWeight: 700,
                    fontSize: 'clamp(2rem, 5vw, 4rem)',
                    color: 'var(--color-highlight)',
                    lineHeight: 1,
                    letterSpacing: '-0.03em',
                  }}
                >
                  0{item.counter.suffix}
                </span>

                {/* ── Label ── */}
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.625rem',
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    color: 'var(--color-accent)',
                  }}
                >
                  {item.counter.label}
                </span>

                {/* ── Title ── */}
                <h3
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontWeight: 500,
                    fontSize: 'clamp(1rem, 1.8vw, 1.25rem)',
                    color: 'var(--color-text-primary)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.02em',
                  }}
                >
                  {item.title}
                </h3>

                {/* ── Description ── */}
                <p
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontWeight: 300,
                    fontSize: 'clamp(0.75rem, 1.2vw, 0.875rem)',
                    color: 'var(--color-text-secondary)',
                    lineHeight: 1.6,
                    maxWidth: '35ch',
                  }}
                >
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
