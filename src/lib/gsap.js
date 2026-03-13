'use client'
// GSAP context and ScrollTrigger registration
// Import this in components that need GSAP
// CJ-Sports: every animation serves the carbon-fiber chassis concept

import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger'
import { motion } from './tokens'

// Register plugins — client-side only
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

// Easing presets — derived from concept.json
export const ease = {
  enter: motion.enter,
  exit: motion.exit,
  smooth: motion.smooth,
  sharp: motion.sharp,
  slow: motion.slow,
  explosive: motion.explosive,
  snap: motion.snap,
}

// Standard entrance animation — fade up from below
export function fadeUp(el, delay = 0) {
  return gsap.fromTo(
    el,
    { y: 40, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: motion.duration.standard,
      ease: motion.enter,
      delay,
    }
  )
}

// Staggered entrance for multiple elements
export function staggerUp(els, stagger = motion.stagger.standard) {
  return gsap.fromTo(
    els,
    { y: 40, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: motion.duration.standard,
      ease: motion.enter,
      stagger,
    }
  )
}

// Explosive entrance — overshoot snap for hero elements
export function explosiveReveal(el, delay = 0) {
  return gsap.fromTo(
    el,
    { y: 60, opacity: 0, scale: 0.95 },
    {
      y: 0,
      opacity: 1,
      scale: 1,
      duration: motion.duration.slow,
      ease: motion.explosive,
      delay,
    }
  )
}

// Respects prefers-reduced-motion — ALWAYS use this wrapper
export function animate(tl) {
  if (typeof window === 'undefined') return tl
  const prefersReduced = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches
  if (prefersReduced) {
    // Complete the timeline instantly — no animation
    tl.progress(1)
    return tl
  }
  return tl
}

// ScrollTrigger helper — standard reveal on scroll
export function scrollReveal(el, options = {}) {
  const defaults = {
    trigger: el,
    start: 'top 85%',
    end: 'bottom 20%',
    toggleActions: 'play none none reverse',
  }
  return ScrollTrigger.create({ ...defaults, ...options })
}

export { gsap, ScrollTrigger }
