import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'

export default function Loader() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => Math.min(p + Math.random() * 12 + 3, 100))
    }, 180)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    gsap.from('.loader-brand', { opacity: 0, y: 30, duration: 1.2, ease: 'power4.out' })
    gsap.from('.loader-sub', { opacity: 0, duration: 0.8, delay: 0.4 })
  }, [])

  return (
    <motion.div
      className="site-loader"
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="bg-white top-0 left-0" />

      <p className="loader-brand">SANKAN</p>

      <p className="loader-sub">Spatial Experience</p>

      <div className="site-loader__bar">
        <div
          className="loader-line"
          style={{ transform: `scaleX(${progress / 100})` }}
        />
      </div>

      <p className="site-loader__count">
        {String(Math.round(progress)).padStart(2, '0')}
      </p>
    </motion.div>
  )
}
