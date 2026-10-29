import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { navLinks } from '../../data/siteConfig'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const isHome = location.pathname === '/'
  const isDark = isHome && !scrolled

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', fn)
    fn()
    return () => window.removeEventListener('scroll', fn)
  }, [])

  useEffect(() => { setOpen(false) }, [location])

  const headerBg = scrolled || !isHome ? 'glass-nav' : 'glass-nav-dark'

  return (
    <>
      <header className={`site-header ${headerBg}`}>
        <div className="site-header__inner">
          <Link to="/" className="site-logo" style={{ color: isDark ? '#F6F5F4' : '#1C1D22' }} data-cursor>
            SANKAN
          </Link>

          <nav className="site-nav">
            {navLinks.map((link) => {
              const active = location.pathname === link.path
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`site-nav__link ${active ? 'is-active' : ''}`}
                  style={{ color: active ? (isDark ? '#B8A9F0' : '#7B6CF6') : (isDark ? 'rgba(246,245,244,0.65)' : '#6B6B78') }}
                  data-cursor
                >
                  {link.name}
                </Link>
              )
            })}
          </nav>

          <Link
            to="/contact"
            className="btn-violet site-nav__cta"
            style={isDark ? { background: '#7B6CF6' } : undefined}
            data-cursor
          >
            Begin Project
          </Link>

          <button
            className="site-menu-btn"
            style={{ color: isDark ? '#F6F5F4' : '#1C1D22' }}
            onClick={() => setOpen(true)}
            aria-label="Open menu"
          >
            <span /><span />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="mobile-overlay"
          >
            <div className="noise-overlay" style={{ opacity: 0.05 }} />
            <div className="mobile-overlay__head">
              <span className="site-logo" style={{ color: '#F6F5F4' }}>SANKAN</span>
              <button onClick={() => setOpen(false)} style={{ color: '#F6F5F4', fontSize: '2rem', background: 'none', border: 'none', cursor: 'pointer' }} aria-label="Close">×</button>
            </div>
            <nav className="mobile-overlay__nav">
              {navLinks.map((link, i) => (
                <motion.div key={link.path} initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}>
                  <Link
                    to={link.path}
                    className="font-display"
                    style={{ fontSize: 'clamp(2rem, 7vw, 3.5rem)', color: '#F6F5F4', textDecoration: 'none' }}
                    onClick={() => setOpen(false)}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <div className="mobile-overlay__foot">
              <Link to="/contact" className="btn-violet w-full justify-center" style={{ background: '#7B6CF6', width: '100%' }} onClick={() => setOpen(false)}>
                Begin Project
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
