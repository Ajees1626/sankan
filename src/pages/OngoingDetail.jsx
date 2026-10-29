import { useParams } from 'react-router-dom'
import { useInView } from 'react-intersection-observer'
import MainLayout from '../layouts/MainLayout'
import MagneticButton from '../components/common/MagneticButton'
import { getOngoingById } from '../data/ongoingProjects'
import { HiOutlineLocationMarker } from 'react-icons/hi'
import { FaCheck, FaClock, FaHourglassHalf } from 'react-icons/fa'
import NotFound from './NotFound'

const statusIcon = { completed: FaCheck, 'in-progress': FaClock, pending: FaHourglassHalf }
const statusColors = {
  completed: { color: '#059669', bg: '#ecfdf5' },
  'in-progress': { color: '#7B6CF6', bg: 'rgba(123,108,246,0.1)' },
  pending: { color: '#6B6B78', bg: '#E7E4E1' },
}

export default function OngoingDetail() {
  const { id } = useParams()
  const project = getOngoingById(id)
  const { ref, inView } = useInView({ triggerOnce: true })

  if (!project) return <NotFound />

  return (
    <MainLayout title={project.title} description={`Ongoing project in ${project.location}`} image={project.thumbnail}>
      <section className="page-hero page-hero--image">
        <img src={project.thumbnail} alt={project.title} className="page-hero__bg" />
        <div className="page-hero__overlay" />
        <div className="container-wide page-hero__inner page-hero__inner--light">
          <span className="page-hero__label">Ongoing Project</span>
          <h1 className="page-hero__title">{project.title}</h1>
          <p className="page-hero__desc flex items-center gap-1">
            <HiOutlineLocationMarker style={{ color: '#7B6CF6' }} /> {project.location}
          </p>
        </div>
      </section>

      <section className="page-section bg-surface">
        <div className="container-wide grid-2">
          <div>
            <h2 className="section-title">Project Timeline</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {project.timeline.map((item) => {
                const Icon = statusIcon[item.status]
                const colors = statusColors[item.status]
                return (
                  <div key={item.phase} className="page-card flex items-center gap-4" style={{ padding: '1.25rem' }}>
                    <div style={{ width: 40, height: 40, borderRadius: '50%', background: colors.bg, color: colors.color, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Icon style={{ fontSize: '0.875rem' }} />
                    </div>
                    <div>
                      <p style={{ fontWeight: 500, color: '#1C1D22' }}>{item.phase}</p>
                      <p style={{ fontSize: '0.75rem', color: '#6B6B78', textTransform: 'capitalize' }}>{item.status.replace('-', ' ')}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          <div ref={ref} className="page-card glow-violet" style={{ padding: '2rem', background: '#1C1D22', color: '#F6F5F4', height: 'fit-content' }}>
            <h3 className="font-display" style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Progress</h3>
            <p className="font-display text-glow" style={{ fontSize: '4rem', lineHeight: 1 }}>{project.progress}%</p>
            <div className="progress-track" style={{ marginTop: '1.25rem', height: 8 }}>
              <div className="progress-track__fill" style={{ width: inView ? `${project.progress}%` : '0%' }} />
            </div>
            <div style={{ marginTop: '2rem', fontSize: '0.875rem', color: '#9A9AA8', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <p>Started: {project.startedDate}</p>
              <p>Expected: <span style={{ color: '#B8A9F0' }}>{project.expectedCompletion}</span></p>
            </div>
          </div>
        </div>
      </section>

      {project.weeklyPhotos?.length > 0 && (
        <section className="page-section page-section--alt">
          <div className="container-wide">
            <h2 className="section-title">Weekly Site Photos</h2>
            <div className="grid-3">
              {project.weeklyPhotos.map((img, i) => (
                <div key={i} className="img-layer" style={{ aspectRatio: '4/3', borderRadius: '0.5rem', overflow: 'hidden' }}>
                  <img src={img} alt={`Site photo ${i + 1}`} loading="lazy" />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="page-section bg-surface text-center">
        <div className="container-wide">
          <MagneticButton to="/contact">Start Your Project</MagneticButton>
        </div>
      </section>
    </MainLayout>
  )
}
