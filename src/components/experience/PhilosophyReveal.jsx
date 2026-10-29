import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const principles = [
  { num: '01', title: 'Precision', desc: 'Every millimeter calculated. Every joint intentional.' },
  { num: '02', title: 'Materiality', desc: 'Hettich. Hafele. Century. Materials that outlast trends.' },
  { num: '03', title: 'Transparency', desc: 'Live project tracking. Weekly updates. Zero surprises.' },
]

export default function PhilosophyReveal() {
  const ref = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.phil-item', { x: (i) => (i % 2 === 0 ? -60 : 60), opacity: 0, duration: 1, stagger: 0.15, ease: 'power3.out', scrollTrigger: { trigger: ref.current, start: 'top 65%' } })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} className="page-section page-section--dark" style={{ position: 'relative', overflow: 'hidden' }}>
      <div className="noise-overlay" style={{ opacity: 0.05 }} />
      <div className="container-wide">
        <div className="grid-2" style={{ marginBottom: '3rem', alignItems: 'flex-end' }}>
          <h2 className="section-title" style={{ color: '#F6F5F4', fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}>
            Design<br /><span className="text-glow">Philosophy</span>
          </h2>
          <p className="section-lead">Three principles that separate craft from commodity.</p>
        </div>
        <div style={{ borderTop: '1px solid #2E2E35' }}>
          {principles.map((p) => (
            <div key={p.num} className="phil-item" style={{ borderBottom: '1px solid #2E2E35', padding: '2.5rem 0.5rem', display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '1.5rem', alignItems: 'center' }}>
              <span style={{ fontSize: '10px', letterSpacing: '0.3em', color: '#B8A9F0' }}>{p.num}</span>
              <div>
                <h3 className="font-display" style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', color: '#F6F5F4', marginBottom: '0.5rem' }}>{p.title}</h3>
                <p className="section-lead" style={{ fontSize: '0.9375rem' }}>{p.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
