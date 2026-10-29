import { useStaggerReveal } from '../../hooks/useScrollReveal'
import SectionHeading from '../common/SectionHeading'
import { instagramPosts } from '../../data/content'
import { FaInstagram } from 'react-icons/fa'
import { siteConfig } from '../../data/siteConfig'

export default function InstagramFeed() {
  const ref = useStaggerReveal('.insta-item', { stagger: 0.06 })

  return (
    <section className="section-padding bg-charcoal">
      <div className="container-luxury">
        <SectionHeading subtitle="Follow Us" title="@sankaninteriors" light />
        <div ref={ref} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {instagramPosts.map((img, i) => (
            <a
              key={i}
              href={siteConfig.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="insta-item group relative aspect-square rounded-xl overflow-hidden img-zoom-container"
              data-cursor
            >
              <img src={img} alt={`Instagram ${i + 1}`} className="w-full h-full object-cover" loading="lazy" />
              <div className="absolute inset-0 bg-charcoal/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <FaInstagram className="text-ivory text-2xl" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
