import { pageHeroes } from '../data/images'
import { useState } from 'react'
import MainLayout from '../layouts/MainLayout'
import PageHero from '../components/common/PageHero'
import MagneticButton from '../components/common/MagneticButton'
import { siteConfig } from '../data/siteConfig'
import { FaWhatsapp, FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', service: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const contactItems = [
    { icon: FaMapMarkerAlt, label: 'Office', value: siteConfig.address },
    { icon: FaPhone, label: 'Phone', value: siteConfig.phone, href: `tel:${siteConfig.phone}` },
    { icon: FaEnvelope, label: 'Email', value: siteConfig.email, href: `mailto:${siteConfig.email}` },
    { icon: FaWhatsapp, label: 'WhatsApp', value: 'Chat with us', href: `https://wa.me/${siteConfig.whatsapp}` },
  ]

  return (
    <MainLayout title="Contact" description="Get in touch with Sankan for a free interior design consultation.">
      <PageHero title="Contact Us" subtitle="Get In Touch" image={pageHeroes.contact} />

      <section className="page-section bg-surface">
        <div className="container-wide grid-2">
          <div>
            <h2 className="section-title">Let&apos;s Create Something Beautiful</h2>
            <p className="section-lead" style={{ marginBottom: '2.5rem' }}>
              Ready to transform your space? Fill out the form and our design team will get back to you within 24 hours.
            </p>

            <div className="contact-info-list">
              {contactItems.map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="contact-info-item">
                  <div className="contact-info-item__icon"><Icon /></div>
                  <div>
                    <p className="contact-info-item__label">{label}</p>
                    {href ? (
                      <a href={href} className="contact-info-item__value" target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" data-cursor>{value}</a>
                    ) : (
                      <p className="contact-info-item__value">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-4 mt-10">
              <MagneticButton href={`https://wa.me/${siteConfig.whatsapp}`} style={{ background: '#7B6CF6' }}>
                <FaWhatsapp style={{ fontSize: '1.125rem' }} /> WhatsApp
              </MagneticButton>
              <MagneticButton href={`tel:${siteConfig.phone}`} variant="outline">
                <FaPhone /> Call Now
              </MagneticButton>
            </div>
          </div>

          <div className="form-card">
            {submitted ? (
              <div className="text-center" style={{ padding: '4rem 0' }}>
                <h3 className="section-title" style={{ color: '#7B6CF6', marginBottom: '1rem' }}>Thank You!</h3>
                <p className="section-lead">We&apos;ve received your enquiry and will contact you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="form-stack">
                <div>
                  <label className="form-label">Full Name</label>
                  <input type="text" required className="form-field" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                </div>
                <div className="form-row-2">
                  <div>
                    <label className="form-label">Email</label>
                    <input type="email" required className="form-field" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                  </div>
                  <div>
                    <label className="form-label">Phone</label>
                    <input type="tel" required className="form-field" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                  </div>
                </div>
                <div>
                  <label className="form-label">Service</label>
                  <select className="form-field" value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })}>
                    <option value="">Select a service</option>
                    <option>Modular Kitchen</option>
                    <option>Interior Design</option>
                    <option>Bedroom</option>
                    <option>Living Room</option>
                    <option>Office Interior</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="form-label">Message</label>
                  <textarea rows={4} className="form-field form-field--textarea" placeholder="Tell us about your project..." value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
                </div>
                <MagneticButton type="submit" className="w-full justify-center" style={{ background: '#7B6CF6', width: '100%' }}>
                  Send Enquiry
                </MagneticButton>
              </form>
            )}
          </div>
        </div>
      </section>

      <section className="map-block">
        <div>
          <FaMapMarkerAlt style={{ fontSize: '2.5rem', color: '#7B6CF6', margin: '0 auto 1rem' }} />
          <p className="section-title" style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>{siteConfig.address}</p>
          <p className="section-lead">Google Maps integration placeholder</p>
        </div>
      </section>
    </MainLayout>
  )
}
