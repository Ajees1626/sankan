import { useParams } from 'react-router-dom'
import { useState } from 'react'
import MainLayout from '../layouts/MainLayout'
import MagneticButton from '../components/common/MagneticButton'
import { getServiceById } from '../data/services'
import NotFound from './NotFound'

export default function ServiceDetail() {
  const { id } = useParams()
  const service = getServiceById(id)
  const [openFaq, setOpenFaq] = useState(null)

  if (!service) return <NotFound />

  return (
    <MainLayout title={service.title} description={service.overview} image={service.hero}>
      <section className="page-hero page-hero--image">
        <img src={service.hero} alt={service.title} className="page-hero__bg" />
        <div className="page-hero__overlay" />
        <div className="container-wide page-hero__inner page-hero__inner--light">
          <span className="page-hero__label">Service</span>
          <h1 className="page-hero__title">{service.title}</h1>
          <p className="page-hero__desc">{service.shortDesc}</p>
        </div>
      </section>

      <section className="page-section bg-surface">
        <div className="container-wide max-w-3xl">
          <h2 className="section-title">Overview</h2>
          <p className="section-lead" style={{ fontSize: '1.125rem' }}>{service.overview}</p>
        </div>
      </section>

      <section className="page-section page-section--alt">
        <div className="container-wide">
          <h2 className="section-title section-title--center">Benefits</h2>
          <div className="grid-3 max-w-4xl mx-auto">
            {service.benefits.map((b) => (
              <div key={b} className="page-card text-center" style={{ padding: '1.5rem' }}>
                <p style={{ fontWeight: 500, color: '#1C1D22' }}>{b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {service.gallery?.length > 0 && (
        <section className="page-section bg-surface">
          <div className="container-wide">
            <h2 className="section-title">Gallery</h2>
            <div className="grid-3">
              {service.gallery.map((img, i) => (
                <div key={i} className="img-layer" style={{ aspectRatio: '4/3', borderRadius: '0.5rem', overflow: 'hidden' }}>
                  <img src={img} alt={`${service.title} ${i + 1}`} loading="lazy" />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="page-section page-section--dark">
        <div className="container-wide grid-2 items-center">
          <div>
            <h2 className="section-title" style={{ color: '#F6F5F4' }}>Materials</h2>
            <div className="flex flex-wrap gap-3">
              {service.materials.map((m) => (
                <span key={m} style={{ padding: '0.5rem 1rem', borderRadius: '99px', border: '1px solid rgba(184,169,240,0.3)', fontSize: '0.875rem', color: '#B8A9F0' }}>{m}</span>
              ))}
            </div>
          </div>
          <div className="text-center">
            <p style={{ color: '#9A9AA8', fontSize: '0.875rem', marginBottom: '0.5rem' }}>Starting Price</p>
            <p className="font-display text-glow" style={{ fontSize: '2.5rem' }}>{service.pricing}</p>
          </div>
        </div>
      </section>

      {service.faqs?.length > 0 && (
        <section className="page-section bg-surface">
          <div className="container-wide max-w-3xl">
            <h2 className="section-title section-title--center">FAQs</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {service.faqs.map((faq, i) => (
                <div key={i} className="page-card">
                  <button type="button" style={{ width: '100%', padding: '1.25rem 1.5rem', background: 'none', border: 'none', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', textAlign: 'left' }} onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                    <span style={{ fontWeight: 500, color: '#1C1D22' }}>{faq.q}</span>
                    <span style={{ color: '#7B6CF6' }}>{openFaq === i ? '−' : '+'}</span>
                  </button>
                  {openFaq === i && <div style={{ padding: '0 1.5rem 1.25rem', color: '#6B6B78', lineHeight: 1.7 }}>{faq.a}</div>}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="page-section page-section--alt text-center">
        <div className="container-wide">
          <h2 className="section-title">Ready to Get Started?</h2>
          <p className="section-lead--center">Book a free consultation for your {service.title.toLowerCase()} project.</p>
          <MagneticButton to="/contact" style={{ marginTop: '2rem' }}>Enquire Now</MagneticButton>
        </div>
      </section>
    </MainLayout>
  )
}
