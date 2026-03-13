'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import { gsap, ScrollTrigger, animate, ease } from '../lib/gsap'
import { motion } from '../lib/tokens'
import siteContent from '../content/site.json'

export default function Hero() {
  const sectionRef        = useRef(null)
  const athleteWrapRef    = useRef(null)
  const logoRef           = useRef(null)
  const topLineRef        = useRef(null)
  const bottomLineRef     = useRef(null)
  const sublineRef        = useRef(null)
  const productRef        = useRef(null)
  const scrollIndicatorRef = useRef(null)

  /* ── Split text into individual letter spans ── */
  const renderLetters = (text) =>
    text.split('').map((char, i) => (
      <span
        key={i}
        className="hero-letter"
        style={{
          display: 'inline-block',
          willChange: 'transform, opacity',
        }}
      >
        {char === ' ' ? '\u00A0' : char}
      </span>
    ))

  /* ── Split headline into two lines ── */
  const headlineParts = siteContent.hero.headline.split(' ')
  const midpoint      = Math.ceil(headlineParts.length / 2)
  const topLine       = headlineParts.slice(0, midpoint).join(' ')
  const bottomLine    = headlineParts.slice(midpoint).join(' ')

  useEffect(() => {
    const ctx = gsap.context(() => {
      /* ────────────────────────────────────────────────
         Entrance timeline
      ──────────────────────────────────────────────── */
      const tl = gsap.timeline({ delay: 0.3 })

      /* 1 — Logo */
      if (logoRef.current) {
        gsap.set(logoRef.current, { opacity: 0, y: 30, scale: 0.85 })
        tl.to(logoRef.current, {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: motion.duration.standard,
          ease: ease.enter,
        })
      }

      /* 2 — Top headline letters */
      const topLetters = topLineRef.current?.querySelectorAll('.hero-letter')
      if (topLetters?.length) {
        gsap.set(topLetters, { opacity: 0, y: 60, scale: 1.15 })
        tl.to(
          topLetters,
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            ease: ease.explosive,
            stagger: 0.04,
          },
          '-=0.4'
        )
      }

      /* 3 — Bottom headline letters */
      const bottomLetters = bottomLineRef.current?.querySelectorAll('.hero-letter')
      if (bottomLetters?.length) {
        gsap.set(bottomLetters, { opacity: 0, y: 60, scale: 1.15 })
        tl.to(
          bottomLetters,
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            ease: ease.explosive,
            stagger: 0.04,
          },
          '-=0.5'
        )
      }

      /* 4 — Subline */
      if (sublineRef.current) {
        gsap.set(sublineRef.current, { opacity: 0, y: 20 })
        tl.to(
          sublineRef.current,
          {
            opacity: 1,
            y: 0,
            duration: motion.duration.standard,
            ease: ease.enter,
          },
          '-=0.4'
        )
      }

      /* 5 — Floating product */
      if (productRef.current) {
        gsap.set(productRef.current, { opacity: 0, y: 80, rotation: -20 })
        tl.to(
          productRef.current,
          {
            opacity: 1,
            y: 0,
            rotation: -12,
            duration: 1.0,
            ease: ease.explosive,
          },
          '-=0.6'
        )

        /* Infinite float after entrance */
        tl.add(() => {
          gsap.to(productRef.current, {
            y: '-=10',
            duration: 2.5,
            ease: 'sine.inOut',
            yoyo: true,
            repeat: -1,
          })
        })
      }

      /* 6 — Scroll indicator */
      if (scrollIndicatorRef.current) {
        gsap.set(scrollIndicatorRef.current, { opacity: 0 })
        tl.to(
          scrollIndicatorRef.current,
          {
            opacity: 1,
            duration: motion.duration.standard,
            ease: ease.enter,
          },
          '-=0.4'
        )

        gsap.to(scrollIndicatorRef.current, {
          y: 8,
          duration: 1.2,
          ease: 'sine.inOut',
          repeat: -1,
          yoyo: true,
          delay: 2,
        })
      }

      animate(tl)

      /* ────────────────────────────────────────────────
         ScrollTrigger parallax (scrub)
      ──────────────────────────────────────────────── */
      if (athleteWrapRef.current) {
        gsap.to(athleteWrapRef.current, {
          y: 80,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        })
      }

      if (productRef.current) {
        gsap.to(productRef.current, {
          y: -30,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        })
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      aria-label="Hero — CJ-Sports"
      style={{
        position: 'relative',
        width: '100%',
        height: '100vh',
        minHeight: '600px',
        overflow: 'hidden',
        backgroundColor: 'var(--color-dominant)',
      }}
    >
      {/* ── Layer 0: Full-bleed athlete background ── */}
      <div
        ref={athleteWrapRef}
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: '-10%',       /* extra room to absorb parallax travel */
          zIndex: 0,
        }}
      >
        <Image
          src={siteContent.hero.image}
          alt=""
          fill
          priority
          sizes="100vw"
          style={{ objectFit: 'cover', objectPosition: 'center top' }}
        />
      </div>

      {/* ── Layer 1: Gradient overlays ── */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 1,
          pointerEvents: 'none',
          background: 'linear-gradient(to top, rgba(5,5,5,0.9) 0%, rgba(5,5,5,0.4) 40%, transparent 70%)',
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 1,
          pointerEvents: 'none',
          background: 'linear-gradient(to right, rgba(5,5,5,0.7) 0%, transparent 50%)',
        }}
      />

      {/* ── Layer 2: Carbon-fiber diagonal overlay ── */}
      <div
        aria-hidden="true"
        className="carbon-texture"
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 2,
          pointerEvents: 'none',
          opacity: 0.03,
          backgroundImage:
            'repeating-linear-gradient(45deg, transparent, transparent 2px, rgba(255,255,255,0.4) 2px, rgba(255,255,255,0.4) 4px)',
        }}
      />

      {/* ── Layer 3: Typography container ── */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          zIndex: 3,
          padding: 'clamp(2rem, 5vw, 6rem)',
          maxWidth: '70vw',
        }}
      >
        {/* CJ-Sports Logo */}
        <div ref={logoRef} style={{ marginBottom: 'clamp(1rem, 2vh, 2rem)' }}>
          <Image
            src="/images/cj-sports-logo.png"
            alt="CJ-Sports logo"
            width={280}
            height={406}
            sizes="(max-width: 768px) 160px, 20vw"
            style={{
              width: 'clamp(160px, 20vw, 280px)',
              height: 'auto',
            }}
          />
        </div>

        {/* Headline */}
        <h1
          className="hero-headline-blend"
          style={{
            fontFamily: 'var(--font-heading)',
            fontWeight: 700,
            fontSize: 'clamp(4rem, 12vw, 12rem)',
            lineHeight: 0.85,
            letterSpacing: '-0.04em',
            textTransform: 'uppercase',
            color: 'var(--color-highlight)',
            mixBlendMode: 'difference',
            margin: 0,
          }}
        >
          <span ref={topLineRef} style={{ display: 'block' }}>
            {renderLetters(topLine)}
          </span>
          <span
            ref={bottomLineRef}
            style={{
              display: 'block',
              color: 'var(--color-accent)',
              marginTop: 'clamp(0.1rem, 0.5vw, 0.25rem)',
            }}
          >
            {renderLetters(bottomLine)}
          </span>
        </h1>

        {/* Subline */}
        <p
          ref={sublineRef}
          style={{
            fontFamily: 'var(--font-body)',
            fontWeight: 300,
            fontSize: 'clamp(0.875rem, 1.5vw, 1.125rem)',
            color: 'var(--color-text-secondary)',
            marginTop: 'clamp(1.25rem, 2.5vw, 2rem)',
            maxWidth: '36ch',
            lineHeight: 1.55,
          }}
        >
          {siteContent.hero.subline}
        </p>
      </div>

      {/* ── Layer 4: Floating product ── */}
      <div
        ref={productRef}
        aria-hidden="true"
        style={{
          position: 'absolute',
          bottom: 'clamp(2rem, 5vh, 4rem)',
          right: 'clamp(2rem, 8vw, 8rem)',
          zIndex: 2,
          transform: 'rotate(-12deg)',
          filter: 'drop-shadow(0 20px 40px rgba(0,0,0,0.6))',
          /* hide on very small screens */
          display: 'block',
        }}
      >
        <style>{`
          @media (max-width: 480px) {
            .hero-product-img { display: none !important; }
          }
          @media (max-width: 768px) {
            .hero-product-img { width: clamp(100px, 28vw, 180px) !important; height: auto !important; }
          }
        `}</style>
        <Image
          src="/images/hero-product.jpg"
          alt="Featured premium sportswear product"
          width={340}
          height={340}
          priority
          className="hero-product-img"
          sizes="(max-width: 480px) 0px, (max-width: 768px) 28vw, 22vw"
          style={{
            width: 'clamp(180px, 22vw, 340px)',
            height: 'clamp(180px, 22vw, 340px)',
            objectFit: 'contain',
          }}
        />
      </div>

      {/* ── Layer 5: Scroll indicator ── */}
      <div
        ref={scrollIndicatorRef}
        aria-hidden="true"
        style={{
          position: 'absolute',
          bottom: 'clamp(1.5rem, 3vh, 3rem)',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 5,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.5rem',
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.625rem',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: 'var(--color-text-secondary)',
          }}
        >
          Scroll
        </span>
        <div
          style={{
            width: '1px',
            height: '32px',
            backgroundColor: 'var(--color-text-secondary)',
          }}
        />
      </div>
    </section>
  )
}
