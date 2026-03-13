'use client'

import { useEffect, useRef, useCallback } from 'react'
import gsap from 'gsap'

export default function Cursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const labelRef = useRef(null)
  const posRef = useRef({ x: 0, y: 0 })
  const isTouch = useRef(false)

  const onMouseMove = useCallback((e) => {
    posRef.current = { x: e.clientX, y: e.clientY }

    gsap.to(dotRef.current, {
      x: e.clientX,
      y: e.clientY,
      duration: 0.1,
      ease: 'power2.out',
      overwrite: 'auto',
    })

    gsap.to(ringRef.current, {
      x: e.clientX,
      y: e.clientY,
      duration: 0.35,
      ease: 'power2.out',
      overwrite: 'auto',
    })
  }, [])

  const onEnterLink = useCallback(() => {
    gsap.to(ringRef.current, {
      width: 48,
      height: 48,
      opacity: 0.5,
      backdropFilter: 'blur(4px)',
      duration: 0.3,
      ease: 'power3.out',
    })
    gsap.to(dotRef.current, {
      scale: 0.5,
      duration: 0.3,
      ease: 'power3.out',
    })
  }, [])

  const onLeaveLink = useCallback(() => {
    gsap.to(ringRef.current, {
      width: 32,
      height: 32,
      opacity: 0.7,
      backdropFilter: 'blur(0px)',
      duration: 0.3,
      ease: 'power3.out',
    })
    gsap.to(dotRef.current, {
      scale: 1,
      duration: 0.3,
      ease: 'power3.out',
    })
    gsap.to(labelRef.current, {
      opacity: 0,
      scale: 0.6,
      duration: 0.2,
      ease: 'power2.in',
    })
  }, [])

  const onEnterProduct = useCallback(() => {
    gsap.to(ringRef.current, {
      width: 64,
      height: 64,
      opacity: 0.9,
      duration: 0.35,
      ease: 'power3.out',
    })
    gsap.to(dotRef.current, {
      scale: 0,
      duration: 0.2,
      ease: 'power2.in',
    })
    gsap.to(labelRef.current, {
      opacity: 1,
      scale: 1,
      duration: 0.3,
      delay: 0.05,
      ease: 'power3.out',
    })
  }, [])

  const onLeaveProduct = useCallback(() => {
    gsap.to(ringRef.current, {
      width: 32,
      height: 32,
      opacity: 0.7,
      duration: 0.3,
      ease: 'power3.out',
    })
    gsap.to(dotRef.current, {
      scale: 1,
      duration: 0.3,
      ease: 'power3.out',
    })
    gsap.to(labelRef.current, {
      opacity: 0,
      scale: 0.6,
      duration: 0.2,
      ease: 'power2.in',
    })
  }, [])

  useEffect(() => {
    /* Detect touch device — bail out entirely */
    const mediaQuery = window.matchMedia('(pointer: coarse)')
    if (mediaQuery.matches) {
      isTouch.current = true
      if (dotRef.current) dotRef.current.style.display = 'none'
      if (ringRef.current) ringRef.current.style.display = 'none'
      return
    }

    /* Respect reduced motion */
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      if (dotRef.current) dotRef.current.style.display = 'none'
      if (ringRef.current) ringRef.current.style.display = 'none'
      return
    }

    window.addEventListener('mousemove', onMouseMove)

    /* Bind hover states to interactive elements */
    const bindListeners = () => {
      const links = Array.from(document.querySelectorAll('a, button, [role="button"]'))
      const products = Array.from(document.querySelectorAll('[data-cursor="product"]'))

      links.forEach((el) => {
        el.addEventListener('mouseenter', onEnterLink)
        el.addEventListener('mouseleave', onLeaveLink)
      })

      products.forEach((el) => {
        el.addEventListener('mouseenter', onEnterProduct)
        el.addEventListener('mouseleave', onLeaveProduct)
      })

      return { links, products }
    }

    const { links, products } = bindListeners()

    /* MutationObserver to rebind on DOM changes */
    const observer = new MutationObserver(() => {
      /* Unbind old */
      links.forEach((el) => {
        el.removeEventListener('mouseenter', onEnterLink)
        el.removeEventListener('mouseleave', onLeaveLink)
      })
      products.forEach((el) => {
        el.removeEventListener('mouseenter', onEnterProduct)
        el.removeEventListener('mouseleave', onLeaveProduct)
      })
      /* Rebind new */
      const fresh = bindListeners()
      links.length = 0
      fresh.links.forEach((el) => links[links.length] = el)
      products.length = 0
      fresh.products.forEach((el) => products[products.length] = el)
    })

    observer.observe(document.body, { childList: true, subtree: true })

    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      observer.disconnect()

      links.forEach((el) => {
        el.removeEventListener('mouseenter', onEnterLink)
        el.removeEventListener('mouseleave', onLeaveLink)
      })
      products.forEach((el) => {
        el.removeEventListener('mouseenter', onEnterProduct)
        el.removeEventListener('mouseleave', onLeaveProduct)
      })
    }
  }, [onMouseMove, onEnterLink, onLeaveLink, onEnterProduct, onLeaveProduct])

  return (
    <div aria-hidden="true">
      {/* Dot — 6px solid white */}
      <div
        ref={dotRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          zIndex: 9999,
          width: 6,
          height: 6,
          borderRadius: '50%',
          backgroundColor: 'var(--color-highlight)',
          pointerEvents: 'none',
          transform: 'translate(-50%, -50%)',
          willChange: 'transform',
        }}
      />

      {/* Ring — 32px expanding ring */}
      <div
        ref={ringRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          zIndex: 9998,
          width: 32,
          height: 32,
          borderRadius: '50%',
          border: '1px solid var(--color-accent)',
          pointerEvents: 'none',
          transform: 'translate(-50%, -50%)',
          opacity: 0.7,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          willChange: 'transform, width, height',
        }}
      >
        {/* SHOP label — visible on product hover */}
        <span
          ref={labelRef}
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '8px',
            fontWeight: 400,
            letterSpacing: '0.15em',
            color: 'var(--color-highlight)',
            opacity: 0,
            transform: 'scale(0.6)',
            pointerEvents: 'none',
            userSelect: 'none',
            whiteSpace: 'nowrap',
          }}
        >
          SHOP
        </span>
      </div>
    </div>
  )
}
