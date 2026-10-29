import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { Link } from 'react-router-dom'
import { projects } from '../../data/projects'

export default function CaseStories() {
  const ref = useRef(null)
  const cases = projects.slice(0, 4)

  useEffect(() => {
    const ctx = gsap.context(() => {
      cases.forEach((_, i) => {
        gsap.from(`.case-row-${i}`, {
          clipPath: 'inset(0 100% 0 0)',
          duration: 1.2,
          ease: 'power4.inOut',
          scrollTrigger: { trigger: `.case-row-${i}`, start: 'top 80%' },
        })
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} className="page-section bg-surface">
      <div className="container-wide">
        <span className="page-hero__label">05 — Case Stories</span>
        <h2 className="section-title" style={{ marginBottom: '3rem' }}>Selected Works</h2>

        <div>
          {cases.map((p, i) => (
            <Link
              key={p.id}
              to={`/projects/${p.id}`}
              className={`case-row case-row-${i}`}
              data-cursor
            >
              <span className="case-row__num">{String(i + 1).padStart(2, '0')}</span>
              <div className="case-row__thumb img-layer">
                <img src={p.image} alt={p.title} loading="lazy" />
              </div>
              <div style={{ flex: 1 }}>
                <h3 className="case-row__title">{p.title}</h3>
                <p className="section-lead" style={{ fontSize: '0.875rem', marginTop: '0.5rem' }}>{p.location} · {p.area} · {p.year}</p>
              </div>
              <span className="case-row__cta">Open →</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
