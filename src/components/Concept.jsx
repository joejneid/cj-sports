'use client'

import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger, animate, ease } from '../lib/gsap'
import { motion } from '../lib/tokens'
import siteContent from '../content/site.json'

export default function Concept() {
  const sectionRef = useRef(null)
  const wordsRef = useRef(null)

  useEffect(() => {
    const words = wordsRef.current?.querySelectorAll('.manifesto-word')
    if (!words?.length) return

    const ctx = gsap.context(() => {
      gsap.set(words, { opacity: 0.08, y: 20 })

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          end: 'bottom 40%',
          scrub: 1,
        },
      })

      words.forEach((word, i) => {
        tl.to(
          word,
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: ease.explosive,
          },
          i * 0.15
        )
      })

      animate(tl)
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const statement = siteContent.manifesto.statement
  const wordElements = statement.split(' ').map((word, i) => (
    <span
      key={i}
      className="manifesto-word"
      style={{
        display: 'inline-block',
        marginRight: '0.35em',
        willChange: 'transform, opacity',
      }}
    >
      {word}
    </span>
  ))

  return (
    <section
      ref={sectionRef}
      aria-label="Brand manifesto"
      style={{
        position: 'relative',
        width: '100%',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 'clamp(6rem, 15vh, 12rem) clamp(2rem, 5vw, 6rem)',
        backgroundColor: 'var(--color-dominant)',
        overflow: 'hidden',
      }}
    >
      <h2
        ref={wordsRef}
        style={{
          fontFamily: 'var(--font-heading)',
          fontWeight: 700,
          fontSize: 'clamp(2rem, 6vw, 5rem)',
          lineHeight: 1.15,
          textAlign: 'center',
          color: 'var(--color-highlight)',
          maxWidth: '18ch',
          textTransform: 'uppercase',
          letterSpacing: '-0.02em',
        }}
      >
        {wordElements}
      </h2>
    </section>
  )
}
