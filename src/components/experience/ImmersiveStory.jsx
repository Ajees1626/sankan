import { homeHero2 } from '../../data/images'
import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function ImmersiveStory() {
  const sectionRef = useRef(null)
  const imageRef = useRef(null)
  const headingRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(headingRef.current, { y: 60, opacity: 0, duration: 1.2, ease: 'power3.out', scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' } })
      gsap.from(imageRef.current, { clipPath: 'inset(0 100% 0 0)', duration: 1.4, ease: 'power4.inOut', scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' } })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="page-section bg-surface">
      <div className="container-wide grid-2 grid-2--center">
        <div>
          <span className="page-hero__label">01 — Story</span>
          <h2 ref={headingRef} className="section-title" style={{ fontSize: 'clamp(2.25rem, 5vw, 4rem)', lineHeight: 1.1 }}>
            We don&apos;t<br />decorate rooms.
          </h2>
          <p className="section-lead" style={{ marginTop: '2rem' }}>
            Every Sankan project begins as a narrative — your lifestyle, your rhythm, your vision translated into spatial poetry through precision engineering and editorial design thinking. Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quos. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Asperiores non veniam aperiam consequatur ab velit nulla quo id delectus reprehenderit rem excepturi, placeat corrupti! Quod error expedita sed saepe odit doloremque quisquam ea totam excepturi sapiente accusamus id culpa quas quia perspiciatis beatae, voluptas distinctio rem minus alias quibusdam enim? Quis odit libero non reiciendis saepe error illo nihil eum eos maxime delectus assumenda, commodi consequatur aliquid voluptatem. Ipsa possimus cumque voluptates voluptate blanditiis voluptatibus perferendis repellendus voluptas error placeat. Consectetur architecto, fugit, earum dolorum non asperiores nemo sint nobis iste exercitationem sit quidem atque aliquam sapiente reprehenderit dolore tempore, explicabo quaerat enim. Sequi qui facilis voluptatum id ipsam adipisci inventore, atque repudiandae est cumque a, nostrum molestias, tenetur iure distinctio accusamus perferendis? Molestiae aliquam necessitatibus illum suscipit maxime magnam nam repudiandae numquam mollitia cumque inventore quaerat quis cupiditate nihil sunt in quam voluptatibus doloribus, voluptas blanditiis adipisci voluptatem. Corporis dolores tenetur, accusamus velit, corrupti neque incidunt hic a quo omnis nisi earum? Enim ad animi ab quis adipisci rem at eveniet! Ut exercitationem unde porro culpa vero sequi reprehenderit maxime non facilis. Sunt obcaecati debitis beatae officiis. Obcaecati architecto molestiae eaque quisquam debitis. Quas ex corporis molestias eligendi illo!
          </p>
        </div>
        <div style={{ position: 'relative' }}>
          <div ref={imageRef} className="img-layer" style={{ aspectRatio: '4/5', borderRadius: '0.5rem', overflow: 'hidden' }}>
            <img src={homeHero2} alt="Immersive interior" loading="lazy" />
          </div>
          <div className="glass-panel glow-violet" style={{ position: 'absolute', bottom: '-1.5rem', left: '-1rem', padding: '1.5rem 2rem', maxWidth: 220, zIndex: 10 }}>
            <p className="font-display" style={{ fontSize: '2.25rem', color: '#1C1D22' }}>12<span style={{ color: '#7B6CF6' }}>+</span></p>
            <p style={{ fontSize: '0.75rem', color: '#6B6B78', marginTop: '0.25rem' }}>Years of spatial mastery</p>
          </div>
        </div>
      </div>
    </section>
  )
}
