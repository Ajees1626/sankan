import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { Link } from 'react-router-dom'
import { projects } from '../../data/projects'

export default function LivingSpaces() {
  const ref = useRef(null)
  const [active, setActive] = useState(0)
  const featured = projects.filter((p) => p.featured).slice(0, 5)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.space-title', { y: 60, opacity: 0, duration: 1.2, ease: 'power4.out', scrollTrigger: { trigger: ref.current, start: 'top 75%' } })
    }, ref)
    return () => ctx.revert()
  }, [])

  const current = featured[active]

  return (
    <section ref={ref} className="page-section bg-surface">
      <div className="container-wide">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', marginBottom: '3rem' }}>
          <div>
            <span className="page-hero__label">03 — Living Spaces</span>
            <h2 className="space-title section-title" style={{ fontSize: 'clamp(2.25rem, 5vw, 4rem)' }}>Cinematic Portfolios</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            {featured.map((p, i) => (
              <button key={p.id} type="button" onClick={() => setActive(i)} className={`filter-pill ${active === i ? 'is-active' : ''}`} data-cursor>{p.category}</button>
            ))}
          </div>
        </div>

        <Link to={`/projects/${current.id}`} style={{ textDecoration: 'none', color: 'inherit', display: 'block' }} data-cursor>
          <div className="img-layer" style={{ aspectRatio: '21/9', borderRadius: '0.75rem', overflow: 'hidden', background: '#1C1D22', position: 'relative' }}>
            <img key={current.id} src={current.hero} alt={current.title} style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.9 }} />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(28,29,34,0.75), transparent)' }} />
            <div style={{ position: 'absolute', bottom: 0, left: 0, padding: 'clamp(2rem, 5vw, 4rem)', maxWidth: '36rem' }}>
              <span className="page-hero__label">{current.category} — {current.location}</span>
              <h3 className="font-display text-surface" style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', lineHeight: 1.05, marginTop: '0.75rem' }}>{current.title}</h3>
              <div className="flex flex-wrap gap-5" style={{ marginTop: '1.25rem', fontSize: '0.875rem', color: '#9A9AA8' }}>
                <span>{current.area}</span>
                <span>{current.year}</span>
                <span style={{ color: '#B8A9F0' }}>{current.budget}</span>
              </div>
            </div>
          </div>
        </Link>
        <div style={{ marginTop: '2rem', textAlign: 'right' }}>
          <Link to="/projects" className="btn-outline" style={{ fontSize: '10px' }} data-cursor>All Projects →</Link>
        </div>
      </div>
    </section>
  )
}
