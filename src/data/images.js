/** Local images from /public/images — p1–p12 + extra1–extra15 + home heroes */

export const projectImg = (n) => `/images/${n}_result.webp`
export const extraImg = (n) => `/images/extra${n}_result.webp`

export const homeHero1 = '/images/homehero1_result.webp'
export const homeHero2 = '/images/homehero2_result.webp'

export const pageHeroes = {
  about: projectImg(3),
  services: projectImg(2),
  projects: projectImg(1),
  gallery: projectImg(7),
  process: projectImg(4),
  ongoing: projectImg(1),
  contact: projectImg(6),
  testimonials: projectImg(11),
  materials: projectImg(4),
  blog: projectImg(2),
  faq: projectImg(5),
}

export const projectImages = Array.from({ length: 12 }, (_, i) => projectImg(i + 1))
export const extraImages = Array.from({ length: 15 }, (_, i) => extraImg(i + 1))
