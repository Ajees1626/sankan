import { useParams } from 'react-router-dom'
import MainLayout from '../layouts/MainLayout'
import MagneticButton from '../components/common/MagneticButton'
import ProjectCard from '../components/projects/ProjectCard'
import { getProjectById, getRelatedProjects } from '../data/projects'
import { FaStar } from 'react-icons/fa'
import { HiOutlineLocationMarker } from 'react-icons/hi'
import NotFound from './NotFound'

export default function ProjectDetail() {
  const { id } = useParams()
  const project = getProjectById(id)

  if (!project) return <NotFound />

  const related = getRelatedProjects(project.id, project.category)

  return (
    <MainLayout title={project.title} description={project.overview} image={project.hero}>
      <section className="page-hero page-hero--image">
        <img src={project.hero} alt={project.title} className="page-hero__bg" />
        <div className="page-hero__overlay" />
        <div className="container-wide page-hero__inner page-hero__inner--light">
          <span className="page-hero__label">{project.category}</span>
          <h1 className="page-hero__title">{project.title}</h1>
          <div className="page-hero__desc" style={{ display: 'flex', flexWrap: 'wrap', gap: '1.25rem', fontSize: '0.875rem' }}>
            <span className="flex items-center gap-1"><HiOutlineLocationMarker style={{ color: '#7B6CF6' }} /> {project.location}</span>
            <span>{project.area}</span>
            <span>{project.year}</span>
            <span style={{ color: '#B8A9F0' }}>{project.budget}</span>
          </div>
        </div>
      </section>

      <section className="page-section bg-surface">
        <div className="container-wide max-w-3xl">
          <h2 className="section-title">Overview</h2>
          <p className="section-lead" style={{ fontSize: '1.125rem' }}>{project.overview}</p>
        </div>
      </section>

      {project.gallery?.length > 0 && (
        <section className="page-section page-section--alt">
          <div className="container-wide">
            <h2 className="section-title section-title--center">Gallery</h2>
            <div className="grid-2">
              {project.gallery.map((img, i) => (
                <div key={i} className="img-layer" style={{ aspectRatio: '4/3', borderRadius: '0.5rem', overflow: 'hidden' }}>
                  <img src={img} alt={`${project.title} ${i + 1}`} loading="lazy" />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="page-section bg-surface">
        <div className="container-wide grid-2">
          <div>
            <h2 className="section-title">Challenges</h2>
            <p className="section-lead">{project.challenges}</p>
          </div>
          <div>
            <h2 className="section-title">Solution</h2>
            <p className="section-lead">{project.solution}</p>
          </div>
        </div>
      </section>

      {project.materials?.length > 0 && (
        <section className="page-section page-section--dark">
          <div className="container-wide">
            <h2 className="section-title" style={{ color: '#F6F5F4' }}>Materials Used</h2>
            <div className="flex flex-wrap gap-3">
              {project.materials.map((m) => (
                <span key={m} style={{ padding: '0.625rem 1.25rem', borderRadius: '99px', border: '1px solid rgba(184,169,240,0.25)', fontSize: '0.875rem' }}>{m}</span>
              ))}
            </div>
          </div>
        </section>
      )}

      {project.clientReview && (
        <section className="page-section bg-surface">
          <div className="container-wide max-w-3xl text-center">
            <div className="flex justify-center gap-1 mb-6">
              {[...Array(project.clientReview.rating)].map((_, i) => <FaStar key={i} style={{ color: '#7B6CF6' }} />)}
            </div>
            <p className="font-display" style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', fontStyle: 'italic', lineHeight: 1.5, color: '#1C1D22' }}>&ldquo;{project.clientReview.text}&rdquo;</p>
            <p style={{ marginTop: '1.5rem', fontSize: '0.875rem', color: '#6B6B78' }}>— {project.clientReview.name}</p>
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="page-section page-section--alt">
          <div className="container-wide">
            <h2 className="section-title">Related Projects</h2>
            {related.map((p) => <ProjectCard key={p.id} project={p} />)}
          </div>
        </section>
      )}

      <section className="page-section bg-surface text-center">
        <div className="container-wide">
          <h2 className="section-title">Inspired? Let&apos;s Create Yours</h2>
          <p className="section-lead--center">Start your premium interior journey with a free consultation.</p>
          <MagneticButton to="/contact" style={{ marginTop: '2rem' }}>Enquire Now</MagneticButton>
        </div>
      </section>
    </MainLayout>
  )
}
