import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay } from 'swiper/modules'
import 'swiper/css'
import { useScrollReveal } from '../../hooks/useScrollReveal'
import SectionHeading from '../common/SectionHeading'
import { testimonials } from '../../data/testimonials'
import { FaStar, FaPlay } from 'react-icons/fa'

export default function TestimonialsSection() {
  const ref = useScrollReveal()

  return (
    <section className="section-padding">
      <div className="container-luxury">
        <SectionHeading subtitle="Client Stories" title="What Our Clients Say" />
        <div ref={ref}>
          <Swiper
            modules={[Autoplay]}
            spaceBetween={24}
            slidesPerView={1}
            autoplay={{ delay: 6000 }}
            breakpoints={{
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
          >
            {testimonials.map((t) => (
              <SwiperSlide key={t.id}>
                <div className="bg-white rounded-2xl p-8 h-full border border-gold/10 hover:shadow-lg transition-shadow">
                  <div className="flex gap-1 mb-4">
                    {[...Array(t.rating)].map((_, i) => (
                      <FaStar key={i} className="text-gold text-sm" />
                    ))}
                  </div>
                  <p className="text-charcoal/70 leading-relaxed italic">&ldquo;{t.text}&rdquo;</p>
                  <div className="flex items-center gap-4 mt-6 pt-6 border-t border-stone">
                    <img src={t.image} alt={t.name} className="w-12 h-12 rounded-full object-cover" loading="lazy" />
                    <div>
                      <p className="font-medium text-sm">{t.name}</p>
                      <p className="text-xs text-charcoal/50">{t.project}</p>
                    </div>
                    {t.type === 'video' && (
                      <div className="ml-auto w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center">
                        <FaPlay className="text-gold text-xs ml-0.5" />
                      </div>
                    )}
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  )
}
