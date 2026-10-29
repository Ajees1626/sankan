import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { processDetailed } from '../../data/siteConfig'

gsap.registerPlugin(ScrollTrigger)

export default function AnimatedProcess() {
  const ref = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.process-panel', {
        opacity: 0,
        x: 40,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 75%',
          toggleActions: 'play none none none',
        },
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} className="page-section page-section--alt">
      <div className="container-wide grid-2 items-center">
        <div data-reveal>
          <span className="page-hero__label">04 — Process</span>
          <h2 className="section-title" style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', lineHeight: 0.95 }}>
            From vision<br />to <span className="text-glow">reality</span>
          </h2>
          <p className="section-lead" style={{ marginTop: '2rem', maxWidth: '20rem' }}>
            Eight deliberate stages. Each one documented, each one transparent.
          </p>
        </div>

        <div className="process-list" data-lenis-prevent>
          {processDetailed.map((step) => (
            <div key={step.step} className="process-panel glass-panel">
              <span style={{ fontSize: '0.75rem', color: '#7B6CF6', flexShrink: 0, paddingTop: '0.25rem' }}>{step.step}</span>
              <div>
                <h3 className="font-display" style={{ fontSize: '1.25rem', color: '#1C1D22' }}>{step.title}</h3>
                <p className="section-lead" style={{ fontSize: '0.875rem', marginTop: '0.35rem' }}>{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
