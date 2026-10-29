import { pageHeroes } from '../data/images'
import MainLayout from '../layouts/MainLayout'
import PageHero from '../components/common/PageHero'
import SectionHeading from '../components/common/SectionHeading'
import MagneticButton from '../components/common/MagneticButton'
import { materialsData } from '../data/content'

export default function Materials() {
  return (
    <MainLayout title="Materials" description="Premium material brands — Hettich, Hafele, Century Ply, and more.">
      <PageHero title="Materials" subtitle="Premium Partners" image={pageHeroes.materials} />

      <section className="page-section bg-surface">
        <div className="container-wide">
          <SectionHeading subtitle="Quality Assured" title="Brands We Trust" />
          <div className="grid-3">
            {materialsData.map((brand) => (
              <div key={brand.id} className="page-card">
                <div className="img-layer" style={{ aspectRatio: '16/10' }}>
                  <img src={brand.image} alt={brand.name} loading="lazy" />
                </div>
                <div style={{ padding: '1.75rem' }}>
                  <h3 className="font-display" style={{ fontSize: '1.5rem', color: '#1C1D22' }}>{brand.name}</h3>
                  <p style={{ color: '#7B6CF6', fontSize: '0.875rem', marginTop: '0.25rem' }}>Warranty: {brand.warranty}</p>
                  <ul style={{ marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {brand.features.map((f) => (
                      <li key={f} style={{ fontSize: '0.875rem', color: '#6B6B78', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#7B6CF6', flexShrink: 0 }} /> {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section page-section--alt text-center">
        <div className="container-wide">
          <MagneticButton to="/contact">Discuss Material Options</MagneticButton>
        </div>
      </section>
    </MainLayout>
  )
}
