import { useStaggerReveal } from '../../hooks/useScrollReveal'
import SectionHeading from '../common/SectionHeading'

const brands = ['Hettich', 'Hafele', 'Century Ply', 'Greenlam', 'Ebco', 'Asian Paints']

export default function MaterialBrands() {
  const ref = useStaggerReveal('.brand-item', { stagger: 0.08 })

  return (
    <section className="section-padding bg-stone">
      <div className="container-luxury">
        <SectionHeading subtitle="Partners" title="Premium Material Brands" align="center" />
        <div ref={ref} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {brands.map((brand) => (
            <div
              key={brand}
              className="brand-item flex items-center justify-center p-8 rounded-2xl bg-white border border-gold/10 hover:border-gold/30 transition-colors"
            >
              <span className="font-display text-lg text-charcoal/70 hover:text-gold transition-colors text-center">
                {brand}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
