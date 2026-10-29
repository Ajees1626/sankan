import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import usePageMeta from '../hooks/usePageMeta'
import { scrollToTop } from '../lib/scroll'

gsap.registerPlugin(ScrollTrigger)

export default function MainLayout({ children, title, description, image, keywords, type, noIndex }) {
  const location = useLocation()

  usePageMeta({ title, description, image, keywords, type, noIndex })

  useEffect(() => {
    scrollToTop(true)

    const id = requestAnimationFrame(() => {
      requestAnimationFrame(() => ScrollTrigger.refresh(true))
    })

    return () => cancelAnimationFrame(id)
  }, [location.pathname])

  return <>{children}</>
}
