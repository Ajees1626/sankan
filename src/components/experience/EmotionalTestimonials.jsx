import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import { testimonials } from '../../data/testimonials'

export default function EmotionalTestimonials() {
  const ref = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.testi-block', {
        y: 60,
        opacity: 0,
        duration: 1.2,
        stagger: 0.25,
        ease: 'power3.out',
        scrollTrigger: { trigger: ref.current, start: 'top 75%' },
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} className="page-section page-section--alt" style={{ position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: '-10rem', right: '-10rem', width: '24rem', height: '24rem', borderRadius: '50%', background: 'rgba(184,169,240,0.2)', filter: 'blur(100px)', pointerEvents: 'none' }} />

      <div className="container-wide" style={{ position: 'relative', zIndex: 10 }}>
        <span className="page-hero__label">06 — Voices</span>

        <div className="grid-2" style={{ gap: '4rem', marginTop: '2rem' }}>
          {testimonials.slice(0, 2).map((t) => (
            <div key={t.id} className="testi-block">
              <p className="testi-quote">&ldquo;{t.text}&rdquo;</p>
              <div className="testi-author">
                <div className="testi-avatar img-layer">
                  <img src={t.image} alt={t.name} loading="lazy" />
                </div>
                <div>
                  <p style={{ fontWeight: 500, fontSize: '0.875rem', color: '#1C1D22' }}>{t.name}</p>
                  <p style={{ fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#6B6B78', marginTop: '0.25rem' }}>{t.project}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: '4rem', textAlign: 'center' }}>
          <Link to="/testimonials" className="btn-outline" style={{ fontSize: '10px' }} data-cursor>More Stories →</Link>
        </div>
      </div>
    </section>
  )
}
