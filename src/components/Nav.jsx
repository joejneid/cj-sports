'use client'

import { useEffect, useRef, useState, useCallback } from 'react'
import Image from 'next/image'
import gsap from 'gsap'

const NAV_LINKS = [
  { label: 'Shop', href: '#products' },
  { label: 'Brands', href: '#brands' },
  { label: 'Lookbook', href: '#editorial' },
  { label: 'About', href: '#the-edge' },
  { label: 'Contact', href: '#contact' },
]

export default function Nav() {
  const headerRef = useRef(null)
  const overlayRef = useRef(null)
  const navLinksRef = useRef([])
  const mobileLinksRef = useRef([])
  const tlRef = useRef(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [cartCount] = useState(0)

  /* ─── Scroll detection: transparent → solid bg ─── */
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const handleScroll = () => {
      const isScrolled = window.scrollY > 60
      setScrolled(isScrolled)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()

    /* Animate nav links in on mount */
    if (!prefersReduced && navLinksRef.current.length > 0) {
      gsap.fromTo(
        navLinksRef.current,
        { opacity: 0, y: -10 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.08,
          ease: 'power3.out',
          delay: 0.3,
        }
      )
    }

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  /* ─── Mobile overlay animation ─── */
  useEffect(() => {
    if (!overlayRef.current) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (mobileOpen) {
      document.body.style.overflow = 'hidden'
      gsap.set(overlayRef.current, { display: 'flex' })

      if (prefersReduced) {
        gsap.set(overlayRef.current, { opacity: 1 })
        gsap.set(mobileLinksRef.current, { opacity: 1, y: 0 })
        return
      }

      const tl = gsap.timeline()
      tl.fromTo(
        overlayRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.3, ease: 'power2.out' }
      )
      tl.fromTo(
        mobileLinksRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.1,
          ease: 'power3.out',
        },
        '-=0.1'
      )
      tlRef.current = tl
    } else {
      document.body.style.overflow = ''

      if (prefersReduced) {
        gsap.set(overlayRef.current, { display: 'none', opacity: 0 })
        return
      }

      const tl = gsap.timeline({
        onComplete: () => {
          if (overlayRef.current) {
            gsap.set(overlayRef.current, { display: 'none' })
          }
        },
      })
      tl.to(mobileLinksRef.current, {
        opacity: 0,
        y: -20,
        duration: 0.25,
        stagger: 0.05,
        ease: 'power2.in',
      })
      tl.to(overlayRef.current, {
        opacity: 0,
        duration: 0.25,
        ease: 'power2.in',
      })
      tlRef.current = tl
    }

    return () => {
      if (tlRef.current) tlRef.current.kill()
    }
  }, [mobileOpen])

  /* ─── Cleanup on unmount ─── */
  useEffect(() => {
    return () => {
      document.body.style.overflow = ''
      if (tlRef.current) tlRef.current.kill()
    }
  }, [])

  const handleMobileToggle = useCallback(() => {
    setMobileOpen((prev) => !prev)
  }, [])

  const handleLinkClick = useCallback(() => {
    setMobileOpen(false)
  }, [])

  return (
    <>
      <header
        ref={headerRef}
        role="banner"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          padding: '0 clamp(1rem, 4vw, 3rem)',
          height: '72px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          transition: 'background-color 0.4s ease, backdrop-filter 0.4s ease',
          backgroundColor: scrolled
            ? 'var(--color-surface)'
            : 'transparent',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
          borderBottom: scrolled
            ? '1px solid rgba(255, 255, 255, 0.04)'
            : '1px solid transparent',
        }}
      >
        {/* ─── Logo ─── */}
        <a
          href="/"
          aria-label="CJ-Sports — Home"
          style={{
            display: 'flex',
            alignItems: 'center',
            textDecoration: 'none',
            gap: '0.75rem',
            zIndex: 101,
          }}
        >
          <Image
            src="/images/cj-sports-c-mark.png"
            alt="CJ-Sports C mark"
            width={40}
            height={40}
            sizes="40px"
            priority
            style={{
              width: '40px',
              height: 'auto',
              objectFit: 'contain',
              borderRadius: '4px',
            }}
          />
          <span
            style={{
              fontFamily: 'var(--font-heading)',
              fontWeight: 700,
              fontSize: '0.85rem',
              letterSpacing: '0.2em',
              color: 'var(--color-highlight)',
              textTransform: 'uppercase',
            }}
          >
            CJ-Sports
          </span>
        </a>

        {/* ─── Desktop Nav ─── */}
        <nav
          aria-label="Main navigation"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '2.5rem',
          }}
        >
          <ul
            style={{
              display: 'flex',
              listStyle: 'none',
              gap: '2rem',
              margin: 0,
              padding: 0,
            }}
            className="nav-desktop-links"
          >
            {NAV_LINKS.map((link, i) => (
              <li
                key={link.label}
                ref={(el) => { navLinksRef.current[i] = el }}
                style={{ opacity: 0 }}
              >
                <a
                  href={link.href}
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontWeight: 400,
                    fontSize: '0.8rem',
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: 'var(--color-accent)',
                    textDecoration: 'none',
                    transition: 'color 0.25s ease',
                    position: 'relative',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = 'var(--color-highlight)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = 'var(--color-accent)'
                  }}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* ─── Cart Icon ─── */}
          <button
            aria-label={`Shopping cart, ${cartCount} items`}
            style={{
              position: 'relative',
              background: 'none',
              border: 'none',
              padding: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="var(--color-accent)"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 01-8 0" />
            </svg>
            {cartCount > 0 && (
              <span
                style={{
                  position: 'absolute',
                  top: '2px',
                  right: '2px',
                  width: '16px',
                  height: '16px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--color-highlight)',
                  color: 'var(--color-dominant)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '9px',
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  lineHeight: 1,
                }}
              >
                {cartCount}
              </span>
            )}
          </button>

          {/* ─── Mobile Hamburger ─── */}
          <button
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            onClick={handleMobileToggle}
            className="nav-mobile-toggle"
            style={{
              display: 'none',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              gap: '5px',
              background: 'none',
              border: 'none',
              padding: '8px',
              zIndex: 101,
            }}
          >
            <span
              style={{
                display: 'block',
                width: '24px',
                height: '1.5px',
                backgroundColor: 'var(--color-highlight)',
                transition: 'transform 0.3s ease, opacity 0.3s ease',
                transform: mobileOpen
                  ? 'translateY(6.5px) rotate(45deg)'
                  : 'none',
              }}
            />
            <span
              style={{
                display: 'block',
                width: '24px',
                height: '1.5px',
                backgroundColor: 'var(--color-highlight)',
                transition: 'opacity 0.3s ease',
                opacity: mobileOpen ? 0 : 1,
              }}
            />
            <span
              style={{
                display: 'block',
                width: '24px',
                height: '1.5px',
                backgroundColor: 'var(--color-highlight)',
                transition: 'transform 0.3s ease, opacity 0.3s ease',
                transform: mobileOpen
                  ? 'translateY(-6.5px) rotate(-45deg)'
                  : 'none',
              }}
            />
          </button>
        </nav>
      </header>

      {/* ─── Mobile Overlay ─── */}
      <div
        ref={overlayRef}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        style={{
          display: 'none',
          position: 'fixed',
          inset: 0,
          zIndex: 99,
          backgroundColor: 'var(--color-dominant)',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '2rem',
          opacity: 0,
        }}
      >
        {NAV_LINKS.map((link, i) => (
          <a
            key={link.label}
            href={link.href}
            ref={(el) => { mobileLinksRef.current[i] = el }}
            onClick={handleLinkClick}
            style={{
              fontFamily: 'var(--font-heading)',
              fontWeight: 700,
              fontSize: 'clamp(2rem, 8vw, 4rem)',
              letterSpacing: '0.05em',
              textTransform: 'uppercase',
              color: 'var(--color-highlight)',
              textDecoration: 'none',
              opacity: 0,
            }}
          >
            {link.label}
          </a>
        ))}
      </div>

      {/* ─── Responsive Styles ─── */}
      <style jsx global>{`
        .nav-desktop-links {
          display: flex !important;
        }
        .nav-mobile-toggle {
          display: none !important;
        }

        @media (max-width: 768px) {
          .nav-desktop-links {
            display: none !important;
          }
          .nav-mobile-toggle {
            display: flex !important;
          }
        }
      `}</style>
    </>
  )
}
