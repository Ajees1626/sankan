import { pageHeroes } from '../data/images'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import MainLayout from '../layouts/MainLayout'
import PageHero from '../components/common/PageHero'
import MagneticButton from '../components/common/MagneticButton'
import { faqs } from '../data/content'

export default function FAQ() {
  const [open, setOpen] = useState(0)

  return (
    <MainLayout title="FAQ" description="Frequently asked questions about Sankan interior design services.">
      <PageHero title="FAQ" subtitle="Questions" image={pageHeroes.faq} />

      <section className="page-section bg-surface">
        <div className="container-wide max-w-3xl">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {faqs.map((faq, i) => (
              <div key={i} className="page-card">
                <button
                  type="button"
                  className="w-full"
                  style={{ padding: '1.5rem 2rem', textAlign: 'left', background: 'none', border: 'none', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem' }}
                  onClick={() => setOpen(open === i ? -1 : i)}
                  data-cursor
                >
                  <span className="font-display" style={{ fontSize: '1.125rem', color: '#1C1D22', lineHeight: 1.4 }}>{faq.q}</span>
                  <span style={{ color: '#7B6CF6', fontSize: '1.5rem', flexShrink: 0 }}>{open === i ? '−' : '+'}</span>
                </button>
                <AnimatePresence>
                  {open === i && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} style={{ overflow: 'hidden' }}>
                      <div style={{ padding: '0 2rem 1.5rem', color: '#6B6B78', lineHeight: 1.75 }}>{faq.a}</div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <p className="section-lead" style={{ marginBottom: '1.5rem' }}>Still have questions?</p>
            <MagneticButton to="/contact">Contact Us</MagneticButton>
          </div>
        </div>
      </section>
    </MainLayout>
  )
}
