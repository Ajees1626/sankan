import { useRef } from 'react'
import { Link } from 'react-router-dom'
import MainLayout from '../layouts/MainLayout'
import PageHero from '../components/common/PageHero'
import useReveal from '../hooks/useReveal'
import { pageHeroes } from '../data/images'
import { services } from '../data/services'

export default function Services() {
  const ref = useRef(null)
  useReveal(ref, { stagger: 0.14 })

  return (
    <MainLayout title="Services" description="Premium interior design and modular kitchen services by Sankan.">
      <PageHero
        title="Our Services"
        subtitle="Expertise"
        image={pageHeroes.services}
      >
        From modular kitchens to complete home transformations — crafted with precision.
      </PageHero>

      <section ref={ref} className="page-section bg-surface">
        <div className="container-wide services-showcase">
          {services.map((service, i) => (
            <Link
              key={service.id}
              to={`/services/${service.id}`}
              className={`service-showcase ${i % 2 === 1 ? 'service-showcase--reverse' : ''}`}
              data-reveal
              data-cursor
            >
              <div className="service-showcase__media img-layer">
                <img src={service.image} alt={service.title} loading="lazy" />
                <span className="service-showcase__index">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <div className="service-showcase__body">
                <span className="page-hero__label">{service.shortDesc}</span>
                <h3 className="service-showcase__title">{service.title}</h3>
                <p className="section-lead">{service.overview?.slice(0, 120) || service.shortDesc}…</p>
                <span className="service-showcase__link">Explore →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </MainLayout>
  )
}
