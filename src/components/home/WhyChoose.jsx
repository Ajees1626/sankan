import { useStaggerReveal } from '../../hooks/useScrollReveal'
import SectionHeading from '../common/SectionHeading'
import { whyChoose } from '../../data/siteConfig'
import { MdOutlineDesignServices, MdOutlineVerified, MdOutlineSchedule, MdOutlinePalette, MdOutlineViewInAr, MdOutlineGroups } from 'react-icons/md'

const iconMap = {
  materials: MdOutlineDesignServices,
  warranty: MdOutlineVerified,
  delivery: MdOutlineSchedule,
  design: MdOutlinePalette,
  '3d': MdOutlineViewInAr,
  team: MdOutlineGroups,
}

export default function WhyChoose() {
  const ref = useStaggerReveal('.why-card')

  return (
    <section className="section-padding bg-charcoal text-ivory">
      <div className="container-luxury">
        <SectionHeading subtitle="Why Sankan" title="The Sankan Difference" light />
        <div ref={ref} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {whyChoose.map((item) => {
            const Icon = iconMap[item.icon]
            return (
              <div key={item.title} className="why-card group p-8 rounded-2xl border border-ivory/10 hover:border-gold/30 transition-colors">
                <Icon className="text-3xl text-gold mb-4" />
                <h3 className="font-display text-xl mb-2">{item.title}</h3>
                <p className="text-ivory/50 text-sm leading-relaxed">{item.desc}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
