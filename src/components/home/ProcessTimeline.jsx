import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SectionHeading from '../common/SectionHeading'
import { processSteps } from '../../data/siteConfig'

gsap.registerPlugin(ScrollTrigger)

export default function ProcessTimeline() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.process-step', {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
        },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="section-padding">
      <div className="container-luxury">
        <SectionHeading subtitle="How We Work" title="Our Process" />
        <div className="relative">
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-px bg-gold/20 -translate-y-1/2" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-8">
            {processSteps.map((step, i) => (
              <div key={step.title} className="process-step text-center relative">
                <div className="w-16 h-16 mx-auto rounded-full border-2 border-gold flex items-center justify-center bg-ivory relative z-10">
                  <span className="font-display text-lg text-gold">{step.step}</span>
                </div>
                <h3 className="font-display text-lg mt-4">{step.title}</h3>
                <p className="text-sm text-charcoal/50 mt-2">{step.desc}</p>
                {i < processSteps.length - 1 && (
                  <div className="lg:hidden flex justify-center my-4 text-gold">↓</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
