import { useStaggerReveal } from '../../hooks/useScrollReveal'
import { siteConfig } from '../../data/siteConfig'
import { StatCounter } from '../common/SectionHeading'

export default function TrustedNumbers() {
  const ref = useStaggerReveal('.stat-item')

  return (
    <section className="section-padding bg-stone">
      <div ref={ref} className="container-luxury grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
        {siteConfig.stats.map((stat, i) => (
          <div key={i} className="stat-item">
            <StatCounter {...stat} />
          </div>
        ))}
      </div>
    </section>
  )
}
