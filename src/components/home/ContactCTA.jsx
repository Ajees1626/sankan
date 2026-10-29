import { projectImg } from '../../data/images'
import { useScrollReveal } from '../../hooks/useScrollReveal'
import MagneticButton from '../common/MagneticButton'
import { siteConfig } from '../../data/siteConfig'

export default function ContactCTA() {
  const ref = useScrollReveal()

  return (
    <section className="section-padding">
      <div ref={ref} className="container-luxury">
        <div className="relative rounded-3xl overflow-hidden">
          <img
            src={projectImg(2)}
            alt="Contact CTA"
            className="absolute inset-0 w-full h-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-charcoal/70" />
          <div className="relative z-10 py-20 md:py-28 px-8 text-center">
            <p className="text-xs tracking-[0.3em] uppercase text-gold mb-4">Start Your Journey</p>
            <h2 className="font-display text-4xl md:text-5xl text-ivory max-w-2xl mx-auto">
              Ready to Transform Your Space?
            </h2>
            <p className="text-ivory/60 mt-4 max-w-lg mx-auto">
              Book a free consultation with our design experts and bring your dream home to life.
            </p>
            <div className="flex flex-wrap gap-4 justify-center mt-10">
              <MagneticButton to="/contact" variant="gold">
                Book Free Consultation
              </MagneticButton>
              <MagneticButton href={`https://wa.me/${siteConfig.whatsapp}`} variant="outline" className="!border-ivory !text-ivory hover:!bg-ivory hover:!text-charcoal">
                WhatsApp Us
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
