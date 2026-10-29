import { Link } from 'react-router-dom'
import { useStaggerReveal } from '../../hooks/useScrollReveal'
import SectionHeading from '../common/SectionHeading'
import { services } from '../../data/services'

export default function ServicesPreview() {
  const ref = useStaggerReveal('.service-card')

  return (
    <section className="section-padding">
      <div className="container-luxury">
        <SectionHeading subtitle="What We Do" title="Our Services" />
        <div ref={ref} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => (
            <Link
              key={service.id}
              to={`/services/${service.id}`}
              className="service-card group img-zoom-container rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-xl transition-shadow duration-500"
              data-cursor
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img src={service.image} alt={service.title} className="w-full h-full object-cover" loading="lazy" />
              </div>
              <div className="p-6">
                <h3 className="font-display text-xl group-hover:text-gold transition-colors">{service.title}</h3>
                <p className="text-sm text-charcoal/50 mt-2">{service.shortDesc}</p>
                <span className="inline-block mt-4 text-xs tracking-widest uppercase text-gold opacity-0 group-hover:opacity-100 transition-opacity">
                  Explore →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
