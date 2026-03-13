'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { useLenis } from '../lib/lenis'
import { gsap, animate, ease } from '../lib/gsap'
import { motion } from '../lib/tokens'
import Hero from '../components/Hero'
import Concept from '../components/Concept'
import SignatureMoment from '../components/SignatureMoment'
import FeaturedDrops from '../components/FeaturedDrops'
import BrandUniverse from '../components/BrandUniverse'
import TheEdge from '../components/TheEdge'
import Editorial from '../components/Editorial'
import Contact from '../components/Contact'

/* ── Preloader — GSAP PNG brand mark animation ── */
function Preloader({ onComplete }) {
  const preloaderRef = useRef(null)
  const cMarkRef = useRef(null)
  const textRef = useRef(null)
  const [imagesLoaded, setImagesLoaded] = useState(0)
  const timelineStarted = useRef(false)

  const startTimeline = () => {
    if (timelineStarted.current) return
    timelineStarted.current = true

    // Set initial states
    gsap.set(cMarkRef.current, { opacity: 0, scale: 0.7, rotation: -8 })
    gsap.set(textRef.current, { opacity: 0, y: 15 })

    const tl = gsap.timeline({
      onComplete: () => {
        if (onComplete) onComplete()
      },
    })

    // 1. C Mark: scale + rotation + opacity in
    tl.to(cMarkRef.current, {
      opacity: 1,
      scale: 1,
      rotation: 0,
      duration: 0.6,
      ease: ease.explosive,
    })

    // 2. Text: slide up + fade in
    tl.to(
      textRef.current,
      {
        opacity: 1,
        y: 0,
        duration: 0.5,
        ease: ease.enter,
      },
      '-=0.25'
    )

    // 3. Hold — readable pause
    tl.to({}, { duration: 0.4 })

    // 4. Fade out container
    tl.to(preloaderRef.current, {
      opacity: 0,
      scale: 0.98,
      duration: motion.duration.fast,
      ease: ease.exit,
    })

    animate(tl)
  }

  // Trigger timeline when both images are loaded
  useEffect(() => {
    if (imagesLoaded >= 2) {
      startTimeline()
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [imagesLoaded])

  // Safety timeout — force start after 3s if images haven't loaded
  useEffect(() => {
    const safetyTimer = setTimeout(() => {
      startTimeline()
    }, 3000)

    return () => clearTimeout(safetyTimer)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div
      ref={preloaderRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 10000,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'var(--color-dominant)',
        gap: '2rem',
        pointerEvents: 'none',
      }}
    >
      {/* C Mark container — starts hidden, GSAP reveals */}
      <div ref={cMarkRef} style={{ opacity: 0 }}>
        <Image
          src="/images/cj-sports-c-mark.png"
          alt="CJ-Sports C mark"
          width={120}
          height={149}
          onLoad={() => setImagesLoaded((n) => n + 1)}
        />
      </div>

      {/* Text container — starts hidden, GSAP reveals */}
      <div ref={textRef} style={{ opacity: 0 }}>
        <Image
          src="/images/cj-sports-text.png"
          alt="CJ-Sports"
          width={280}
          height={57}
          onLoad={() => setImagesLoaded((n) => n + 1)}
        />
      </div>
    </div>
  )
}

/* ── Main Page ── */
export default function Home() {
  useLenis()
  const [loaded, setLoaded] = useState(false)

  /* Force scroll to top on initial load — defeat browser scroll restoration */
  useEffect(() => {
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual'
    }
    window.scrollTo(0, 0)
    document.documentElement.scrollTop = 0
    document.body.scrollTop = 0
  }, [])

  return (
    <>
      {!loaded && <Preloader onComplete={() => setLoaded(true)} />}
      <div>
        <Hero />
        <Concept />
        <SignatureMoment />
        <FeaturedDrops />
        <BrandUniverse />
        <TheEdge />
        <Editorial />
        <Contact />
      </div>
    </>
  )
}
