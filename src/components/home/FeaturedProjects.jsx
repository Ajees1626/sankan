import { Link } from 'react-router-dom'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Autoplay } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import { useScrollReveal } from '../../hooks/useScrollReveal'
import SectionHeading from '../common/SectionHeading'
import { projects } from '../../data/projects'
import { HiOutlineLocationMarker } from 'react-icons/hi'

export default function FeaturedProjects() {
  const ref = useScrollReveal()
  const featured = projects.filter((p) => p.featured)

  return (
    <section className="section-padding overflow-hidden">
      <div className="container-luxury">
        <SectionHeading subtitle="Portfolio" title="Featured Projects" />
        <div ref={ref}>
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={24}
            slidesPerView={1}
            navigation
            pagination={{ clickable: true }}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            breakpoints={{
              640: { slidesPerView: 1.2 },
              1024: { slidesPerView: 1.5 },
              1280: { slidesPerView: 2 },
            }}
            className="!pb-14"
          >
            {featured.map((project) => (
              <SwiperSlide key={project.id}>
                <Link
                  to={`/projects/${project.id}`}
                  className="group block img-zoom-container rounded-2xl overflow-hidden relative"
                  data-cursor
                >
                  <div className="aspect-[16/10]">
                    <img src={project.image} alt={project.title} className="w-full h-full object-cover" loading="lazy" />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-8">
                    <span className="text-xs tracking-widest uppercase text-gold">{project.category}</span>
                    <h3 className="font-display text-2xl md:text-3xl text-ivory mt-2">{project.title}</h3>
                    <div className="flex items-center gap-2 text-ivory/60 text-sm mt-2">
                      <HiOutlineLocationMarker /> {project.location}
                    </div>
                    <span className="inline-block mt-4 text-sm tracking-widest uppercase text-gold opacity-0 group-hover:opacity-100 transition-opacity">
                      View Case Study →
                    </span>
                  </div>
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
        <div className="text-center mt-8">
          <Link to="/projects" className="text-sm tracking-widest uppercase text-gold hover:text-copper transition-colors" data-cursor>
            View All Projects →
          </Link>
        </div>
      </div>
    </section>
  )
}
