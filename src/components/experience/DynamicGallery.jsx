import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap } from 'gsap'
import { galleryItems } from '../../data/gallery'

export default function DynamicGallery() {
  const ref = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.gallery-cell', {
        scale: 0.85,
        opacity: 0,
        duration: 1,
        stagger: { amount: 0.6, from: 'random' },
        ease: 'power3.out',
        scrollTrigger: { trigger: ref.current, start: 'top 70%' },
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  const items = galleryItems.slice(0, 8)

  return (
    <section ref={ref} className="page-section page-section--dark" style={{ position: 'relative', overflow: 'hidden' }}>
      <div className="noise-overlay" style={{ opacity: 0.04 }} />
      <div className="container-wide" style={{ position: 'relative', zIndex: 10 }}>
        <div className="flex flex-col items-start justify-between gap-6" style={{ marginBottom: '4rem' }}>
          <h2 className="section-title" style={{ color: '#F6F5F4', fontSize: 'clamp(2.5rem, 6vw, 5rem)', lineHeight: 0.95, marginBottom: 0 }}>
            Dynamic<br /><span className="text-glow">Gallery</span>
          </h2>
          <Link to="/gallery" className="btn-outline" style={{ color: '#F6F5F4', borderColor: 'rgba(255,255,255,0.2)', fontSize: '10px' }} data-cursor>
            Full Gallery →
          </Link>
        </div>

        <div className="gallery-grid">
          {items.map((item, i) => (
            <div
              key={item.id}
              className={`gallery-cell img-layer ${i === 0 ? 'gallery-cell--tall' : ''}`}
              style={{ aspectRatio: i === 0 ? 'auto' : i % 3 === 1 ? '3/4' : '4/3' }}
            >
              <img src={item.image} alt={item.title} loading="lazy" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
