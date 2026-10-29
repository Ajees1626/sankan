import { useState, useEffect } from 'react'
import { useLocation, useRoutes } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { LoaderProvider } from './contexts/LoaderContext'
import Loader from './components/common/Loader'
import ExperienceCursor from './components/common/ExperienceCursor'
import Navbar from './components/common/Navbar'
import Footer from './components/common/Footer'
import { routeConfig } from './routes/routeConfig'
import useLenis from './hooks/useLenis'
import { scrollToTop } from './lib/scroll'

gsap.registerPlugin(ScrollTrigger)

const pageTransition = {
  initial: { opacity: 0, y: 36 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -18 },
  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
}

function App() {
  const location = useLocation()
  const [isLoading, setIsLoading] = useState(true)
  const element = useRoutes(routeConfig)

  useLenis(!isLoading)

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2800)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (isLoading) return
    scrollToTop(true)
    const id = requestAnimationFrame(() => {
      requestAnimationFrame(() => ScrollTrigger.refresh(true))
    })
    return () => cancelAnimationFrame(id)
  }, [location.pathname, isLoading])

  return (
    <LoaderProvider isLoading={isLoading}>
      <ExperienceCursor />
      <AnimatePresence mode="wait">
        {isLoading && <Loader key="loader" />}
      </AnimatePresence>

      {!isLoading && (
        <>
          <Navbar />
          <AnimatePresence
            mode="wait"
            onExitComplete={() => {
              scrollToTop(true)
              requestAnimationFrame(() => {
                requestAnimationFrame(() => ScrollTrigger.refresh(true))
              })
            }}
          >
            <motion.div key={location.pathname} {...pageTransition} style={{ width: '100%' }}>
              {element}
            </motion.div>
          </AnimatePresence>
          <Footer />
        </>
      )}
    </LoaderProvider>
  )
}

export default App
