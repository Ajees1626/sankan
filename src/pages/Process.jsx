import { useRef } from 'react'
import { pageHeroes, projectImages } from '../data/images'
import MainLayout from '../layouts/MainLayout'
import PageHero from '../components/common/PageHero'
import MagneticButton from '../components/common/MagneticButton'
import useReveal from '../hooks/useReveal'
import { processDetailed } from '../data/siteConfig'

const stepImages = projectImages.slice(0, 8)

export default function Process() {
  const ref = useRef(null)
  useReveal(ref, { stagger: 0.1 })

  return (
    <MainLayout title="Our Process" description="Discover our step-by-step interior design process.">
      <PageHero title="Our Process" subtitle="How We Work" image={pageHeroes.process}>
        A transparent, milestone-driven process that ensures quality at every stage.
      </PageHero>

      <section className="process-intro page-section bg-surface">
        <div className="container-wide process-intro__inner" data-reveal>
          <span className="page-hero__label">The Journey</span>
          <h2 className="section-title" style={{ fontSize: 'clamp(2.25rem, 5vw, 4rem)', maxWidth: '14ch' }}>
            Eight stages.<br /><span className="text-glow">Zero surprises.</span>
          </h2>
          <p className="section-lead" style={{ maxWidth: '32rem', marginTop: '1.5rem' }}>
            From first consultation to final handover — every milestone is documented, tracked, and shared with you in real time.
          </p>
        </div>
      </section>

      <section ref={ref} className="page-section page-section--alt">
        <div className="container-wide">
          <div className="process-bento">
            {processDetailed.map((step, i) => (
              <article key={step.title} className={`process-bento__card ${i === 0 || i === 3 ? 'process-bento__card--wide' : ''}`} data-reveal>
                <div className="process-bento__img img-layer">
                  <img src={stepImages[i % stepImages.length]} alt={step.title} loading="lazy" />
                </div>
                <div className="process-bento__body">
                  <span className="process-bento__step">{step.step}</span>
                  <h3 className="process-bento__title">{step.title}</h3>
                  <p className="section-lead">{step.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section page-section--dark text-center">
        <div className="container-wide" data-reveal>
          <h2 className="section-title" style={{ color: '#F6F5F4' }}>Ready to Begin?</h2>
          <p className="section-lead" style={{ margin: '1rem auto 2rem', maxWidth: '28rem' }}>
            Start with a free consultation and experience the Sankan difference.
          </p>
          <MagneticButton to="/contact" style={{ background: '#7B6CF6' }}>Book Consultation</MagneticButton>
        </div>
      </section>
    </MainLayout>
  )
}
