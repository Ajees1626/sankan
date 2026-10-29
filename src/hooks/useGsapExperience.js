import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function usePinnedHorizontal(ref) {
  const containerRef = useRef(null)

  useEffect(() => {
    const section = ref?.current || containerRef.current
    if (!section) return

    const track = section.querySelector('[data-hscroll-track]')
    if (!track) return

    const ctx = gsap.context(() => {
      const scrollWidth = track.scrollWidth - window.innerWidth

      gsap.to(track, {
        x: -scrollWidth,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${scrollWidth}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      })
    }, section)

    return () => ctx.revert()
  }, [ref])

  return containerRef
}

export function useSplitTextReveal(ref, options = {}) {
  useEffect(() => {
    const el = ref?.current
    if (!el) return

    const chars = el.querySelectorAll('[data-char]')
    if (!chars.length) return

    const ctx = gsap.context(() => {
      gsap.from(chars, {
        y: '110%',
        rotateX: -40,
        opacity: 0,
        duration: 1.2,
        stagger: options.stagger ?? 0.03,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: el,
          start: options.start ?? 'top 80%',
          toggleActions: 'play none none none',
        },
      })
    }, el)

    return () => ctx.revert()
  }, [ref, options.stagger, options.start])
}

export function useClipReveal(ref) {
  useEffect(() => {
    const el = ref?.current
    if (!el) return

    const ctx = gsap.context(() => {
      gsap.from(el, {
        clipPath: 'inset(100% 0 0 0)',
        duration: 1.4,
        ease: 'power4.inOut',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      })
    }, el)

    return () => ctx.revert()
  }, [ref])
}
