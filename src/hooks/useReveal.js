import { useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function useReveal(ref, options = {}) {
  useEffect(() => {
    const root = ref?.current
    if (!root) return

    const targets = root.querySelectorAll('[data-reveal]')
    if (!targets.length) return

    const ctx = gsap.context(() => {
      gsap.from(targets, {
        y: options.y ?? 48,
        opacity: 0,
        duration: options.duration ?? 0.9,
        stagger: options.stagger ?? 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: options.trigger ? root.querySelector(options.trigger) : root,
          start: options.start ?? 'top 82%',
          toggleActions: 'play none none none',
        },
      })
    }, root)

    return () => ctx.revert()
  }, [ref, options.y, options.duration, options.stagger, options.start, options.trigger])
}
