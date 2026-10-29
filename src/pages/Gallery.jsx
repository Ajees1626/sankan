import { useState } from 'react'
import MainLayout from '../layouts/MainLayout'
import PageHero from '../components/common/PageHero'
import { pageHeroes } from '../data/images'
import { galleryItems, galleryFilters } from '../data/gallery'

const filterMap = {
  All: () => true,
  Photos: (item) => item.type === 'photos',
  Videos: (item) => item.type === 'videos',
  '360 Tour': (item) => item.type === '360',
  Drone: (item) => item.type === 'drone',
  'Before After': (item) => item.type === 'before-after',
}

export default function Gallery() {
  const [filter, setFilter] = useState('All')
  const [lightbox, setLightbox] = useState(null)
  const filtered = galleryItems.filter(filterMap[filter] || filterMap.All)

  return (
    <MainLayout title="Gallery" description="Browse our interior design gallery.">
      <PageHero
        title="Gallery"
        subtitle="Visual Stories"
        image={pageHeroes.gallery}
      />

      <section className="page-section page-section--tight-top bg-surface">
        <div className="container-wide">
          <div className="filter-bar" style={{ marginBottom: '2.5rem' }}>
            {galleryFilters.map((f) => (
              <button key={f} type="button" onClick={() => setFilter(f)} className={`filter-pill ${filter === f ? 'is-active' : ''}`} data-cursor>
                {f}
              </button>
            ))}
          </div>

          <div className="gallery-masonry">
            {filtered.map((item) => (
              <div key={item.id} className="gallery-item img-layer" onClick={() => setLightbox(item)} data-cursor>
                <img src={item.image} alt={item.title} loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {lightbox && (
        <div
          className="fixed inset-0 flex items-center justify-center"
          style={{ zIndex: 10000, background: 'rgba(28,29,34,0.95)', padding: '1.5rem' }}
          onClick={() => setLightbox(null)}
        >
          <img src={lightbox.image} alt={lightbox.title} style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain', borderRadius: '0.5rem' }} />
          <button type="button" onClick={() => setLightbox(null)} style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', color: '#F6F5F4', fontSize: '2rem', background: 'none', border: 'none', cursor: 'pointer' }}>×</button>
        </div>
      )}
    </MainLayout>
  )
}
