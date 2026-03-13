'use client'

import { useEffect, useRef, useCallback } from 'react'
import Image from 'next/image'
import { gsap, ScrollTrigger, animate, ease } from '../lib/gsap'
import { motion } from '../lib/tokens'
import siteContent from '../content/site.json'

/* ── Pick 6 products: 2 per brand (sneaker first, then next available) ── */
const brandNames = ['Nike', 'Puma', 'Adidas']
const featuredProducts = brandNames.flatMap((brand) => {
  const brandProducts = siteContent.products.filter((p) => p.brand === brand)
  return brandProducts.slice(0, 2)
})

export default function FeaturedDrops() {
  const sectionRef = useRef(null)
  const gridRef = useRef(null)

  useEffect(() => {
    const cards = gridRef.current?.querySelectorAll('.drop-card')
    if (!cards?.length) return

    const ctx = gsap.context(() => {
      cards.forEach((card, i) => {
        const fromLeft = i % 2 === 0
        gsap.set(card, {
          opacity: 0,
          x: fromLeft ? -60 : 60,
          y: 30,
        })

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse',
          },
        })

        tl.to(card, {
          opacity: 1,
          x: 0,
          y: 0,
          duration: motion.duration.standard,
          ease: ease.enter,
          delay: i * motion.stagger.fast,
        })

        animate(tl)
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  /* ── 3D perspective tilt on hover ── */
  const handleMouseMove = useCallback((e) => {
    const card = e.currentTarget
    const rect = card.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5

    gsap.to(card, {
      rotateY: x * 12,
      rotateX: -y * 12,
      duration: motion.duration.fast,
      ease: ease.enter,
    })
  }, [])

  const handleMouseLeave = useCallback((e) => {
    gsap.to(e.currentTarget, {
      rotateY: 0,
      rotateX: 0,
      duration: motion.duration.standard,
      ease: ease.smooth,
    })
  }, [])

  return (
    <section
      ref={sectionRef}
      id="products"
      aria-label="Featured Drops"
      style={{
        position: 'relative',
        width: '100%',
        padding: 'clamp(4rem, 10vh, 8rem) clamp(1rem, 3vw, 2rem)',
        backgroundColor: 'var(--color-dominant)',
      }}
    >
      {/* ── Section heading ── */}
      <header
        style={{
          maxWidth: '1440px',
          margin: '0 auto',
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
          Featured Drops
        </h2>
        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontWeight: 300,
            fontSize: 'clamp(0.875rem, 1.5vw, 1.125rem)',
            color: 'var(--color-text-secondary)',
            marginTop: '0.5rem',
          }}
        >
          The latest from Nike, Puma, and Adidas.
        </p>
      </header>

      {/* ── Product grid ── */}
      <div
        ref={gridRef}
        style={{
          maxWidth: '1440px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 340px), 1fr))',
          gap: 'clamp(1rem, 2vw, 2rem)',
          perspective: '1200px',
        }}
      >
        {featuredProducts.map((product) => (
          <article
            key={product.id}
            className="drop-card"
            data-cursor="product"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
              position: 'relative',
              backgroundColor: 'var(--color-surface)',
              borderRadius: '4px',
              border: '1px solid rgba(255,255,255,0.04)',
              overflow: 'hidden',
              transformStyle: 'preserve-3d',
              willChange: 'transform, opacity',
            }}
          >
            {/* ── Badge ── */}
            {product.badge && (
              <span
                style={{
                  position: 'absolute',
                  top: '0.75rem',
                  left: '0.75rem',
                  zIndex: 3,
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.625rem',
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  color: 'var(--color-dominant)',
                  backgroundColor: 'var(--color-accent)',
                  padding: '0.2rem 0.5rem',
                }}
              >
                {product.badge}
              </span>
            )}

            {/* ── Product image ── */}
            <div
              style={{
                position: 'relative',
                width: '100%',
                aspectRatio: '1 / 1',
                overflow: 'hidden',
              }}
            >
              <Image
                src={product.image}
                alt={`${product.brand} ${product.name}`}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                style={{
                  objectFit: 'contain',
                  padding: '1.5rem',
                  transition: 'transform 0.4s ease',
                }}
              />

              {/* ── Hover overlay: ADD TO CART ── */}
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  inset: 0,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: 'rgba(5,5,5,0.7)',
                  opacity: 0,
                  transition: 'opacity 0.3s ease',
                }}
                className="cart-overlay"
              >
                <span
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontWeight: 500,
                    fontSize: '0.75rem',
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    color: 'var(--color-highlight)',
                    border: '1px solid var(--color-highlight)',
                    padding: '0.75rem 1.5rem',
                  }}
                >
                  ADD TO CART
                </span>
              </div>
            </div>

            {/* ── Product info ── */}
            <div
              style={{
                padding: 'clamp(1rem, 2vw, 1.5rem)',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.375rem',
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
                {product.brand}
              </span>
              <h3
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontWeight: 700,
                  fontSize: 'clamp(1rem, 1.8vw, 1.25rem)',
                  color: 'var(--color-highlight)',
                  textTransform: 'uppercase',
                  letterSpacing: '-0.01em',
                }}
              >
                {product.name}
              </h3>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 'clamp(0.875rem, 1.5vw, 1.125rem)',
                  color: 'var(--color-accent)',
                  letterSpacing: '0.05em',
                }}
              >
                ${typeof product.price === 'number' ? product.price.toFixed(2) : product.price}
              </span>
            </div>
          </article>
        ))}
      </div>

      {/* ── Hover styles ── */}
      <style jsx>{`
        .drop-card:hover .cart-overlay {
          opacity: 1 !important;
        }
        .drop-card:hover img {
          transform: scale(1.05);
        }
      `}</style>
    </section>
  )
}
