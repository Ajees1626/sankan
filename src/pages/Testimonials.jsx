import { pageHeroes } from '../data/images'
import MainLayout from '../layouts/MainLayout'
import PageHero from '../components/common/PageHero'
import { testimonials, googleReviews } from '../data/testimonials'
import { FaStar, FaPlay, FaGoogle } from 'react-icons/fa'

export default function Testimonials() {
  return (
    <MainLayout title="Testimonials" description="Read what our clients say about Sankan interior design projects.">
      <PageHero title="Testimonials" subtitle="Client Stories" image={pageHeroes.testimonials} />

      <section className="page-section bg-surface">
        <div className="container-wide">
          <h2 className="section-title section-title--center">Video & Photo Reviews</h2>
          <div className="grid-2">
            {testimonials.map((t) => (
              <div key={t.id} className="page-card">
                <div className="img-layer" style={{ aspectRatio: '16/9', position: 'relative' }}>
                  <img src={t.image} alt={t.name} loading="lazy" />
                  {t.type === 'video' && (
                    <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(28,29,34,0.3)' }}>
                      <div style={{ width: 56, height: 56, borderRadius: '50%', background: '#7B6CF6', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <FaPlay style={{ color: '#fff', marginLeft: 3 }} />
                      </div>
                    </div>
                  )}
                </div>
                <div style={{ padding: '1.75rem' }}>
                  <div style={{ display: 'flex', gap: 4, marginBottom: '0.75rem' }}>
                    {[...Array(t.rating)].map((_, i) => <FaStar key={i} style={{ color: '#7B6CF6', fontSize: '0.875rem' }} />)}
                  </div>
                  <p style={{ fontStyle: 'italic', color: '#6B6B78', lineHeight: 1.7 }}>&ldquo;{t.text}&rdquo;</p>
                  <p style={{ marginTop: '1rem', fontWeight: 500, color: '#1C1D22' }}>{t.name}</p>
                  <p style={{ fontSize: '0.875rem', color: '#9A9AA8' }}>{t.project}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section page-section--alt">
        <div className="container-wide max-w-3xl">
          <div className="flex items-center justify-center gap-3 mb-10">
            <FaGoogle style={{ fontSize: '1.75rem', color: '#7B6CF6' }} />
            <h2 className="section-title" style={{ marginBottom: 0 }}>Google Reviews</h2>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {googleReviews.map((review, i) => (
              <div key={i} className="page-card" style={{ padding: '1.75rem' }}>
                <div className="flex justify-between items-center mb-3">
                  <p style={{ fontWeight: 500, color: '#1C1D22' }}>{review.name}</p>
                  <div className="flex gap-1">
                    {[...Array(review.rating)].map((_, j) => <FaStar key={j} style={{ color: '#7B6CF6', fontSize: '0.75rem' }} />)}
                  </div>
                </div>
                <p className="section-lead">{review.text}</p>
                <p style={{ fontSize: '0.75rem', color: '#9A9AA8', marginTop: '0.75rem' }}>{review.date}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </MainLayout>
  )
}
