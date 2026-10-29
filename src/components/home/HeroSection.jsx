import { homeHero1 } from '../../data/images'
import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { HiArrowDown } from 'react-icons/hi'
import MagneticButton from '../common/MagneticButton'

export default function HeroSection() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-subtitle', { y: 30, opacity: 0, duration: 1, delay: 0.3 })
      gsap.from('.hero-title span', {
        y: 100,
        opacity: 0,
        duration: 1.2,
        stagger: 0.1,
        delay: 0.5,
        ease: 'power4.out',
      })
      gsap.from('.hero-cta', { y: 30, opacity: 0, duration: 1, delay: 1.2 })
      gsap.from('.hero-scroll', { opacity: 0, duration: 1, delay: 1.5 })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="relative h-screen w-full overflow-hidden">
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
        poster={homeHero1}
      >
        <source src="https://assets.mixkit.co/videos/preview/mixkit-modern-apartment-living-room-4945-large.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal/50 via-charcoal/30 to-charcoal/70" />

      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
        <p className="hero-subtitle text-xs tracking-[0.4em] uppercase text-gold mb-6">
          Premium Interior Design
        </p>
        <h1 className="hero-title font-display text-5xl md:text-7xl lg:text-8xl text-ivory leading-[1.1] max-w-5xl">
          <span className="inline-block">Crafting</span>{' '}
          <span className="inline-block italic text-gold">Luxury</span>{' '}
          <span className="inline-block">Living Spaces</span>
        </h1>
        <p className="hero-cta mt-8 text-ivory/70 text-lg max-w-xl">
          Transform your home into a masterpiece of design, craftsmanship, and premium materials.
        </p>
        <div className="hero-cta flex flex-wrap gap-4 mt-10 justify-center">
          <MagneticButton to="/projects" variant="gold">
            View Our Work
          </MagneticButton>
          <MagneticButton to="/contact" variant="outline" className="!border-ivory !text-ivory hover:!bg-ivory hover:!text-charcoal">
            Book Free Consultation
          </MagneticButton>
        </div>
      </div>

      <div className="hero-scroll absolute bottom-8 left-1/2 -translate-x-1/2 text-ivory/50 animate-bounce">
        <HiArrowDown className="text-2xl" />
      </div>
    </section>
  )
}
