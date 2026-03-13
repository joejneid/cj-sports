'use client'

import { useEffect, useRef, useState } from 'react'
import { gsap, ScrollTrigger, animate, ease } from '../lib/gsap'
import { motion } from '../lib/tokens'
import siteContent from '../content/site.json'

const contactData = siteContent.contact

export default function Contact() {
  const sectionRef = useRef(null)
  const headlineRef = useRef(null)
  const formRef = useRef(null)
  const socialsRef = useRef(null)
  const [email, setEmail] = useState('')
  const [focused, setFocused] = useState(false)

  useEffect(() => {
    const ctx = gsap.context(() => {
      /* ── Headline entrance ── */
      if (headlineRef.current) {
        gsap.set(headlineRef.current, { opacity: 0, y: 40 })

        const headlineTl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        })

        headlineTl.to(headlineRef.current, {
          opacity: 1,
          y: 0,
          duration: motion.duration.standard,
          ease: ease.enter,
        })

        animate(headlineTl)
      }

      /* ── Form entrance ── */
      if (formRef.current) {
        gsap.set(formRef.current, { opacity: 0, y: 30 })

        const formTl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        })

        formTl.to(formRef.current, {
          opacity: 1,
          y: 0,
          duration: motion.duration.standard,
          ease: ease.enter,
          delay: 0.2,
        })

        animate(formTl)
      }

      /* ── Social links stagger entrance ── */
      const socialItems = socialsRef.current?.querySelectorAll('.social-link')
      if (socialItems?.length) {
        gsap.set(socialItems, { opacity: 0, y: 20 })

        const socialTl = gsap.timeline({
          scrollTrigger: {
            trigger: socialsRef.current,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        })

        socialTl.to(socialItems, {
          opacity: 1,
          y: 0,
          duration: motion.duration.standard,
          ease: ease.enter,
          stagger: motion.stagger?.fast || 0.08,
        })

        animate(socialTl)
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    /* [PLACEHOLDER] — wire to newsletter API */
    setEmail('')
  }

  return (
    <section
      ref={sectionRef}
      id="contact"
      aria-label="Contact and Newsletter"
      style={{
        position: 'relative',
        width: '100%',
        padding: 'clamp(6rem, 12vh, 10rem) clamp(1rem, 3vw, 2rem)',
        backgroundColor: 'var(--color-dominant)',
        borderTop: '1px solid var(--color-neutral)',
      }}
    >
      <div
        style={{
          maxWidth: '1440px',
          margin: '0 auto',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          gap: 'clamp(2rem, 4vh, 4rem)',
        }}
      >
        {/* ── Headline ── */}
        <div ref={headlineRef}>
          <h2
            style={{
              fontFamily: 'var(--font-heading)',
              fontWeight: 700,
              fontSize: 'clamp(2rem, 5vw, 4.5rem)',
              color: 'var(--color-highlight)',
              textTransform: 'uppercase',
              letterSpacing: '-0.03em',
              lineHeight: 1,
            }}
          >
            {contactData.headline}
          </h2>
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontWeight: 300,
              fontSize: 'clamp(0.875rem, 1.5vw, 1.125rem)',
              color: 'var(--color-text-secondary)',
              marginTop: 'clamp(0.75rem, 1.5vh, 1.25rem)',
              maxWidth: '50ch',
              margin: 'clamp(0.75rem, 1.5vh, 1.25rem) auto 0',
            }}
          >
            {contactData.newsletter_cta}
          </p>
        </div>

        {/* ── Newsletter form ── */}
        <form
          ref={formRef}
          onSubmit={handleSubmit}
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '1.5rem',
            width: '100%',
            maxWidth: '480px',
          }}
        >
          <div
            style={{
              position: 'relative',
              width: '100%',
            }}
          >
            <label
              htmlFor="newsletter-email"
              style={{
                position: 'absolute',
                width: '1px',
                height: '1px',
                overflow: 'hidden',
                clip: 'rect(0, 0, 0, 0)',
              }}
            >
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              placeholder="YOUR EMAIL"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              style={{
                width: '100%',
                backgroundColor: 'transparent',
                border: 'none',
                borderBottom: `1px solid ${focused ? 'var(--color-highlight)' : 'var(--color-text-secondary)'}`,
                padding: '1rem 0',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                letterSpacing: '0.2em',
                color: 'var(--color-text-primary)',
                outline: 'none',
                transition: 'border-color 0.3s ease',
              }}
            />
            {/* ── Animated underline ── */}
            <div
              style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                height: '1px',
                backgroundColor: 'var(--color-highlight)',
                width: focused ? '100%' : '0%',
                transition: 'width 0.4s cubic-bezier(0.77, 0, 0.175, 1)',
              }}
            />
          </div>

          <button
            type="submit"
            aria-label="Subscribe to newsletter"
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
              padding: '1rem 2.5rem',
              transition: 'opacity 0.3s ease',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.85')}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
          >
            Join the Movement
          </button>
        </form>

        {/* ── Direct contact ── */}
        <a
          href={`mailto:${contactData.email}`}
          aria-label={`Email ${contactData.email}`}
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.75rem',
            letterSpacing: '0.15em',
            color: 'var(--color-text-secondary)',
            textDecoration: 'none',
            transition: 'color 0.3s ease',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-highlight)')}
          onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--color-text-secondary)')}
        >
          {contactData.email}
        </a>

        {/* ── Social links ── */}
        <nav ref={socialsRef} aria-label="Social media links">
          <ul
            style={{
              display: 'flex',
              gap: 'clamp(1.5rem, 3vw, 3rem)',
              listStyle: 'none',
              padding: 0,
              margin: 0,
            }}
          >
            {contactData.socials.map((social) => (
              <li key={social.platform}>
                <a
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Follow CJ-Sports on ${social.platform}`}
                  className="social-link"
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontWeight: 500,
                    fontSize: '0.75rem',
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                    color: 'var(--color-text-secondary)',
                    textDecoration: 'none',
                    transition: 'color 0.3s ease',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-highlight)')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--color-text-secondary)')}
                >
                  {social.platform}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* ── Footer ── */}
        <footer
          style={{
            marginTop: 'clamp(2rem, 4vh, 4rem)',
            paddingTop: 'clamp(1.5rem, 3vh, 2.5rem)',
            borderTop: '1px solid var(--color-neutral)',
            width: '100%',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1rem',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.625rem',
              letterSpacing: '0.15em',
              color: 'var(--color-text-secondary)',
              textTransform: 'uppercase',
            }}
          >
            &copy; {new Date().getFullYear()} CJ-Sports. All rights reserved.
          </span>
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.625rem',
              letterSpacing: '0.15em',
              color: 'var(--color-text-secondary)',
              textTransform: 'uppercase',
            }}
          >
            No Doubts, No Limits.
          </span>
        </footer>
      </div>
    </section>
  )
}