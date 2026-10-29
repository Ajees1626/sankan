import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  initDesktopMaterialMotion,
  initMobileMaterialMotion,
  initParallax,
} from '../animations/materialMotion'

gsap.registerPlugin(ScrollTrigger)

export default function useMaterialAnimation(sectionRef, sceneRef, materials) {
  const [activeIndex, setActiveIndex] = useState(0)
  const indexRef = useRef(0)

  const setIndex = (idx) => {
    if (indexRef.current !== idx) {
      indexRef.current = idx
      setActiveIndex(idx)
    }
  }

  useEffect(() => {
    const section = sectionRef.current
    const scene = sceneRef.current
    if (!section || !scene || !materials?.length) return

    let cleanup = () => {}
    const mm = gsap.matchMedia()

    mm.add('(min-width: 769px)', () => {
      const destroyScroll = initDesktopMaterialMotion(section, scene, materials, setIndex)
      const destroyParallax = initParallax(scene)
      cleanup = () => {
        destroyScroll()
        destroyParallax()
      }
      return cleanup
    })

    mm.add('(max-width: 768px)', () => {
      cleanup = initMobileMaterialMotion(section, scene, materials, setIndex)
      return cleanup
    })

    return () => {
      mm.revert()
      cleanup()
    }
  }, [sectionRef, sceneRef, materials])

  return activeIndex
}
