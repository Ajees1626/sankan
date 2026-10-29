import { homeHero1 } from '../../data/images'
import { gsap } from 'gsap'
import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'

export default function ExperienceHero() {
  const ref = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.3 })
      tl.from('[data-hero-line]', { y: '120%', duration: 1.4, stagger: 0.12, ease: 'power4.out' })
        .from('[data-hero-sub]', { y: 30, opacity: 0, duration: 1 }, '-=0.6')
        .from('[data-hero-cta]', { y: 20, opacity: 0, duration: 0.8, stagger: 0.1 }, '-=0.5')
        .from('[data-hero-scroll]', { opacity: 0, duration: 1 }, '-=0.3')

      gsap.to('[data-hero-glow]', {
        opacity: 0.6,
        scale: 1.1,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} className="hero-section bg-ink" style={{ position: 'relative', overflow: 'hidden', width: '100%' }}>
      <video
        autoPlay muted loop playsInline
        aria-label="Modern interior architecture showcase"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.55 }}
        poster={homeHero1}
      >
        <source src="https://assets.mixkit.co/videos/preview/mixkit-modern-apartment-living-room-4945-large.mp4" type="video/mp4" />
      </video>

      <div className="noise-overlay" style={{ opacity: 0.07 }} />
      <div data-hero-glow style={{ position: 'absolute', top: '25%', right: '-25%', width: '60vw', height: '60vw', borderRadius: '50%', opacity: 0.2, filter: 'blur(120px)', background: '#7B6CF6' }} />
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '55%', background: 'linear-gradient(to top, #1C1D22, rgba(28,29,34,0.7), transparent)' }} />

      <div className="hero-section__content" style={{ position: 'relative', zIndex: 10, minHeight: 'inherit', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', paddingBottom: 'clamp(4rem, 10vw, 7rem)', paddingTop: 'var(--nav-h)' }}>
        <div className="container-wide">
          <p data-hero-sub className="page-hero__label">Interior Architecture — Digital Craft</p>

          <h1 className="hero-headline font-display text-surface">
            <span style={{ display: 'block', overflow: 'hidden', paddingBottom: '0.25rem' }}><span data-hero-line style={{ display: 'block' }}>Spaces</span></span>
            <span style={{ display: 'block', overflow: 'hidden', paddingBottom: '0.5rem' }}><span data-hero-line className="text-glow" style={{ display: 'block' }}>Reimagined</span></span>
          </h1>

          <div className="hero-section__actions" style={{ marginTop: 'clamp(1.5rem, 4vw, 2.5rem)' }}>
            <div className="grid-2 hero-section__grid" style={{ alignItems: 'flex-end', gap: 'clamp(1.25rem, 3vw, 2rem)' }}>
              <p data-hero-sub className="section-lead" style={{ maxWidth: '20rem', marginBottom: 0 }}>
                Not a website. An exhibition of how interior architecture becomes living art.
              </p>
              <div className="hero-section__cta flex flex-wrap gap-4" style={{ justifyContent: 'flex-end' }}>
                <Link data-hero-cta to="/projects" className="btn-violet glow-violet" style={{ background: '#7B6CF6' }} data-cursor>Explore Work</Link>
                <Link data-hero-cta to="/contact" className="btn-outline" style={{ color: '#F6F5F4', borderColor: 'rgba(255,255,255,0.25)' }} data-cursor>Begin</Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div data-hero-scroll style={{ position: 'absolute', bottom: '1.5rem', left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', color: '#6B6B78', zIndex: 10 }}>
        <span style={{ fontSize: 9, letterSpacing: '0.4em', textTransform: 'uppercase' }}>Scroll</span>
        <div style={{ width: 1, height: 40, background: 'linear-gradient(to bottom, #B8A9F0, transparent)' }} />
      </div>

      <div className="glass-panel-dark" style={{ position: 'absolute', top: '38%', right: '2rem', borderRadius: '1rem', padding: '1.25rem', maxWidth: 200, zIndex: 10, display: 'none' }} id="hero-stat">
        <p className="page-hero__label" style={{ marginBottom: '0.5rem' }}>Est. 2014</p>
        <p className="font-display text-surface" style={{ fontSize: '1.875rem' }}>150+</p>
        <p style={{ fontSize: '0.75rem', color: '#6B6B78', marginTop: '0.25rem' }}>Spaces crafted</p>
      </div>
    </section>
  )
}
