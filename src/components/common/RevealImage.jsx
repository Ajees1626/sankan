import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function RevealImage({ src, alt, aspect = '4/5', variant = 'editorial' }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const ctx = gsap.context(() => {
      gsap.from(el, {
        clipPath: 'inset(0 100% 0 0)',
        duration: 1.3,
        ease: 'power4.inOut',
        scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none none' },
      })

      const img = el.querySelector('img')
      if (img) {
        gsap.fromTo(img, { scale: 1.15 }, {
          scale: 1,
          duration: 1.6,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none none' },
        })

        gsap.to(img, {
          yPercent: 12,
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 1.2 },
        })
      }
    }, ref)

    return () => ctx.revert()
  }, [src])

  return (
    <div ref={ref} className={`reveal-image reveal-image--${variant}`} style={{ aspectRatio: aspect }}>
      <img src={src} alt={alt} loading="lazy" />
      <div className="reveal-image__accent" aria-hidden />
    </div>
  )
}
