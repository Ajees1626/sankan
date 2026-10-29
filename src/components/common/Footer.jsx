import { Link } from 'react-router-dom'
import { siteConfig } from '../../data/siteConfig'

const navItems = [
  { label: 'About', path: '/about' },
  { label: 'Projects', path: '/projects' },
  { label: 'Services', path: '/services' },
  { label: 'Ongoing', path: '/ongoing-projects' },
  { label: 'Process', path: '/process' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Contact', path: '/contact' },
]

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="noise-overlay" style={{ opacity: 0.04 }} />
      <div className="site-footer__main">
        <div className="site-footer__grid">
          <div>
            <h2 className="site-footer__headline">
              Let&apos;s build<br />
              <span className="text-glow">something</span><br />
              extraordinary.
            </h2>
            <Link to="/contact" className="btn-violet" style={{ background: '#7B6CF6' }} data-cursor>
              Begin Project →
            </Link>
          </div>

          <div className="site-footer__col">
            <span className="site-footer__col-title">Navigate</span>
            <ul className="site-footer__links">
              {navItems.map((item) => (
                <li key={item.path}>
                  <Link to={item.path} data-cursor>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="site-footer__col">
            <span className="site-footer__col-title">Contact</span>
            <p className="site-footer__contact-text">{siteConfig.address}</p>
            <a href={`tel:${siteConfig.phone}`} className="site-footer__contact-link">{siteConfig.phone}</a>
            <a href={`mailto:${siteConfig.email}`} className="site-footer__contact-link">{siteConfig.email}</a>
            <a href={`https://wa.me/${siteConfig.whatsapp}`} className="site-footer__contact-link" target="_blank" rel="noopener noreferrer">
              WhatsApp Us
            </a>
          </div>
        </div>
      </div>

      <div className="site-footer__bottom">
        <p className="site-footer__copy">© {new Date().getFullYear()} Sankan Interiors</p>
        <p className="site-footer__copy">Crafted as a digital experience</p>
      </div>
    </footer>
  )
}
