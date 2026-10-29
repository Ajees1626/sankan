import { gsap } from 'gsap'

export function fadeInUp(target, options = {}) {
  return gsap.from(target, {
    y: options.y ?? 40,
    opacity: 0,
    duration: options.duration ?? 1,
    ease: 'power3.out',
    stagger: options.stagger ?? 0.1,
    delay: options.delay ?? 0,
  })
}

export function textReveal(target) {
  return gsap.from(target, {
    y: '100%',
    duration: 1,
    stagger: 0.1,
    ease: 'power4.out',
  })
}
