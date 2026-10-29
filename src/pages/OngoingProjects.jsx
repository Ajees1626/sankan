import { pageHeroes } from '../data/images'
import { Link } from 'react-router-dom'
import { useInView } from 'react-intersection-observer'
import MainLayout from '../layouts/MainLayout'
import PageHero from '../components/common/PageHero'
import { ongoingProjects } from '../data/ongoingProjects'
import { HiOutlineLocationMarker } from 'react-icons/hi'

function ProgressBar({ progress }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 })

  return (
    <div ref={ref} style={{ marginTop: '1.25rem' }}>
      <div className="progress-header">
        <span style={{ color: '#6B6B78' }}>Progress</span>
        <span style={{ color: '#7B6CF6', fontWeight: 500 }}>{progress}%</span>
      </div>
      <div className="progress-track">
        <div className="progress-track__fill" style={{ width: inView ? `${progress}%` : '0%' }} />
      </div>
    </div>
  )
}

export default function OngoingProjects() {
  return (
    <MainLayout title="Ongoing Projects" description="Track our current interior design projects in real-time.">
      <PageHero
        title="Ongoing Projects"
        subtitle="Live Updates"
        image={pageHeroes.ongoing}
      >
        Transparency at every stage. Follow our active projects from design to handover.
      </PageHero>

      <section className="page-section bg-surface">
        <div className="container-wide grid-3">
          {ongoingProjects.map((project) => (
            <Link key={project.id} to={`/ongoing-projects/${project.id}`} className="ongoing-card" data-cursor>
              <div className="ongoing-card__img">
                <img src={project.thumbnail} alt={project.title} loading="lazy" />
              </div>
              <div className="ongoing-card__body">
                <h3 className="ongoing-card__title">{project.title}</h3>
                <p className="ongoing-card__meta">
                  <HiOutlineLocationMarker style={{ color: '#7B6CF6' }} /> {project.location}
                </p>
                <p style={{ fontSize: '0.75rem', color: '#9A9AA8', marginTop: '0.35rem' }}>Started: {project.startedDate}</p>
                <ProgressBar progress={project.progress} />
                <p style={{ fontSize: '0.8125rem', color: '#6B6B78', marginTop: '1rem' }}>
                  Expected: <span style={{ color: '#7B6CF6' }}>{project.expectedCompletion}</span>
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </MainLayout>
  )
}
