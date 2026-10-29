import { useEffect, useRef } from 'react'

import { gsap } from 'gsap'



function isTouchDevice() {

  return window.matchMedia('(hover: none), (pointer: coarse)').matches

}



export default function ExperienceCursor() {

  const dotRef = useRef(null)

  const ringRef = useRef(null)



  useEffect(() => {

    if (isTouchDevice()) return undefined



    const dot = dotRef.current

    const ring = ringRef.current

    if (!dot || !ring) return undefined



    let mx = 0, my = 0, rx = 0, ry = 0

    let rafId = 0



    const onMove = (e) => {

      mx = e.clientX

      my = e.clientY

      dot.style.left = `${mx - 6}px`

      dot.style.top = `${my - 6}px`

    }



    const tick = () => {

      rx += (mx - rx) * 0.12

      ry += (my - ry) * 0.12

      ring.style.left = `${rx - 24}px`

      ring.style.top = `${ry - 24}px`

      rafId = requestAnimationFrame(tick)

    }

    rafId = requestAnimationFrame(tick)



    const onEnter = () => ring.classList.add('is-hover')

    const onLeave = () => ring.classList.remove('is-hover')



    const onExploreEnter = () => {

      ring.classList.add('is-explore')

      ring.classList.remove('is-hover')

    }

    const onExploreLeave = () => ring.classList.remove('is-explore')



    document.addEventListener('mousemove', onMove)



    const bindCursor = () => {

      const els = document.querySelectorAll('a, button, [data-cursor]')

      const exploreEls = document.querySelectorAll('[data-cursor-explore]')



      els.forEach((el) => {

        el.addEventListener('mouseenter', onEnter)

        el.addEventListener('mouseleave', onLeave)

      })

      exploreEls.forEach((el) => {

        el.addEventListener('mouseenter', onExploreEnter)

        el.addEventListener('mouseleave', onExploreLeave)

      })



      return { els, exploreEls }

    }



    let bound = bindCursor()

    const observer = new MutationObserver(() => {

      bound.els.forEach((el) => {

        el.removeEventListener('mouseenter', onEnter)

        el.removeEventListener('mouseleave', onLeave)

      })

      bound.exploreEls.forEach((el) => {

        el.removeEventListener('mouseenter', onExploreEnter)

        el.removeEventListener('mouseleave', onExploreLeave)

      })

      bound = bindCursor()

    })

    observer.observe(document.body, { childList: true, subtree: true })



    return () => {

      cancelAnimationFrame(rafId)

      document.removeEventListener('mousemove', onMove)

      observer.disconnect()

      bound.els.forEach((el) => {

        el.removeEventListener('mouseenter', onEnter)

        el.removeEventListener('mouseleave', onLeave)

      })

      bound.exploreEls.forEach((el) => {

        el.removeEventListener('mouseenter', onExploreEnter)

        el.removeEventListener('mouseleave', onExploreLeave)

      })

    }

  }, [])



  if (typeof window !== 'undefined' && isTouchDevice()) return null



  return (

    <>

      <div ref={dotRef} className="cursor-spot" />

      <div ref={ringRef} className="cursor-ring" />

    </>

  )

}

