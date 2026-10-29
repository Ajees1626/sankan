import { useState } from 'react'
import { Link } from 'react-router-dom'
import { siteConfig } from '../../data/siteConfig'

export default function InteractiveContact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  return (
    <section className="page-section page-section--dark" style={{ position: 'relative', overflow: 'hidden', minHeight: '80vh', display: 'flex', alignItems: 'center' }}>
      <div className="noise-overlay" style={{ opacity: 0.05 }} />
      <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 'min(800px, 80vw)', height: 'min(800px, 80vw)', borderRadius: '50%', background: 'rgba(123,108,246,0.12)', filter: 'blur(120px)', pointerEvents: 'none' }} />

      <div className="container-wide" style={{ position: 'relative', zIndex: 2, width: '100%' }}>
        <div className="grid-2 items-center">
          <div>
            <span className="page-hero__label">07 — Begin</span>
            <h2 className="section-title" style={{ color: '#F6F5F4', fontSize: 'clamp(2.25rem, 5vw, 4rem)' }}>
              Start your<br /><span className="text-glow">spatial</span><br />journey
            </h2>
            <p className="section-lead" style={{ marginTop: '2rem' }}>Not a form. A conversation starter. Tell us what you envision.</p>
            <div className="flex flex-wrap gap-4" style={{ marginTop: '2.5rem' }}>
              <a href={`https://wa.me/${siteConfig.whatsapp}`} className="btn-violet glow-violet" style={{ background: '#7B6CF6' }} data-cursor>WhatsApp</a>
              <a href={`tel:${siteConfig.phone}`} className="btn-outline" style={{ color: '#F6F5F4', borderColor: 'rgba(255,255,255,0.2)' }} data-cursor>Call</a>
            </div>
          </div>

          <div className="form-card glass-panel-dark glow-violet" style={{ background: 'rgba(28,29,34,0.75)' }}>
            <form onSubmit={(e) => e.preventDefault()} className="form-stack">
              <div>
                <label className="form-label" style={{ color: '#B8A9F0' }}>Your Name</label>
                <input className="input-lux" style={{ color: '#F6F5F4', borderColor: 'rgba(255,255,255,0.15)' }} placeholder="Enter your name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </div>
              <div>
                <label className="form-label" style={{ color: '#B8A9F0' }}>Email</label>
                <input type="email" className="input-lux" style={{ color: '#F6F5F4', borderColor: 'rgba(255,255,255,0.15)' }} placeholder="your@email.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              </div>
              <div>
                <label className="form-label" style={{ color: '#B8A9F0' }}>Vision</label>
                <textarea rows={3} className="input-lux" style={{ color: '#F6F5F4', borderColor: 'rgba(255,255,255,0.15)', resize: 'none' }} placeholder="Describe your dream space..." value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
              </div>
              <Link to="/contact" className="btn-violet w-full justify-center glow-violet" style={{ background: '#7B6CF6', width: '100%' }} data-cursor>Send Enquiry →</Link>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
