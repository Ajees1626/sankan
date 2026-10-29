import { useRef } from 'react'
import MainLayout from '../layouts/MainLayout'
import PageHero from '../components/common/PageHero'
import SectionHeading from '../components/common/SectionHeading'
import RevealImage from '../components/common/RevealImage'
import useReveal from '../hooks/useReveal'
import { pageHeroes, projectImg, extraImg } from '../data/images'
import { team, achievements } from '../data/content'

const stats = [
  { value: '150+', label: 'Projects Delivered' },
  { value: '12+', label: 'Years Experience' },
  { value: '98%', label: 'Client Satisfaction' },
  { value: '50+', label: 'Expert Team' },
]

export default function About() {
  const storyRef = useRef(null)
  const missionRef = useRef(null)
  const founderRef = useRef(null)
  const teamRef = useRef(null)
  useReveal(storyRef)
  useReveal(missionRef, { stagger: 0.12 })
  useReveal(founderRef)
  useReveal(teamRef, { stagger: 0.08 })

  return (
    <MainLayout title="About Us" description="Learn about Sankan — premium interior design company with 12+ years of excellence.">
      <PageHero title="Our Story" subtitle="About Sankan" image={pageHeroes.about} />

      <section ref={storyRef} className="page-section bg-surface">
        <div className="container-wide about-story">
          <div className="about-story__text" data-reveal>
            <SectionHeading subtitle="Since 2014" title="Crafting Dreams Into Reality" align="left" />
            <p className="section-lead" style={{ marginBottom: '1.25rem' }}>
              Sankan was founded with a singular vision — to bring world-class interior design and modular kitchen solutions to South Tamil Nadu.
            </p>
            <p className="section-lead">
              Every project we undertake reflects our commitment to premium materials, meticulous craftsmanship, and on-time delivery.
            </p>
          </div>
          <RevealImage
            src={projectImg(1)}
            alt="Sankan showroom"
            aspect="4/5"
            variant="editorial"
          />
        </div>
      </section>

      <section className="stats-band">
        <div className="stats-band__track">
          {[...stats, ...stats].map((s, i) => (
            <div key={`${s.label}-${i}`} className="stats-band__item">
              <span className="stats-band__value">{s.value}</span>
              <span className="stats-band__label">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section ref={missionRef} className="page-section page-section--dark">
        <div className="container-wide mission-grid">
          <div className="mission-card" data-reveal>
            <span className="page-hero__label">Mission</span>
            <h2 className="section-title" style={{ color: '#F6F5F4', fontSize: 'clamp(2rem, 4vw, 3rem)' }}>Elevate Every Home</h2>
            <p className="section-lead">To deliver premium interior solutions that combine aesthetic excellence with functional innovation.</p>
          </div>
          <div className="mission-card mission-card--accent" data-reveal>
            <span className="page-hero__label">Vision</span>
            <h2 className="section-title" style={{ color: '#F6F5F4', fontSize: 'clamp(2rem, 4vw, 3rem)' }}>South India&apos;s Finest</h2>
            <p className="section-lead">To be recognized as the most trusted premium interior design brand in South India.</p>
          </div>
        </div>
      </section>

      <section ref={founderRef} className="page-section bg-surface">
        <div className="container-wide founder-block">
          <RevealImage
            src={extraImg(14)}
            alt="Founder"
            aspect="1/1"
            variant="circle"
          />
          <div data-reveal>
            <SectionHeading subtitle="Leadership" title="Meet Our Founder" align="left" />
            <h3 className="founder-name">Sankar A.</h3>
            <p className="section-lead" style={{ marginBottom: '1rem' }}>
              With over 15 years in the interior design industry, Sankar founded Sankan with a passion for transforming ordinary spaces into extraordinary living environments.
            </p>
            <p className="section-lead">
              His hands-on approach ensures every Sankan project meets the highest standards of quality and design excellence.
            </p>
          </div>
        </div>
      </section>

      <section ref={teamRef} className="page-section page-section--alt">
        <div className="container-wide">
          <SectionHeading subtitle="Our People" title="The Team" />
          <div className="team-grid">
            {team.map((member) => (
              <div key={member.name} className="team-card" data-reveal>
                <div className="team-card__img img-layer">
                  <img src={member.image} alt={member.name} loading="lazy" />
                </div>
                <h3 className="team-card__name">{member.name}</h3>
                <p className="team-card__role">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="page-section bg-surface">
        <div className="container-wide">
          <SectionHeading subtitle="Recognition" title="Achievements" />
          <div className="achieve-grid">
            {achievements.map((a) => (
              <div key={a.year} className="achieve-card" data-reveal>
                <span className="achieve-card__year">{a.year}</span>
                <p className="section-lead">{a.title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </MainLayout>
  )
}
