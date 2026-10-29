import { Link } from 'react-router-dom'
import { HiOutlineLocationMarker } from 'react-icons/hi'

export default function ProjectCard({ project }) {
  return (
    <Link to={`/projects/${project.id}`} className="project-item" data-cursor>
      <div className="project-item__img">
        <img src={project.image} alt={project.title} loading="lazy" />
      </div>
      <div className="project-item__footer">
        <div>
          <h3 className="project-item__title">{project.title}</h3>
          <p className="project-item__meta">
            <HiOutlineLocationMarker style={{ display: 'inline', color: '#7B6CF6', marginRight: 4 }} />
            {project.location} · {project.area} · {project.year} · <span style={{ color: '#7B6CF6' }}>{project.budget}</span>
          </p>
        </div>
        <span className="project-item__cta">Case Study →</span>
      </div>
    </Link>
  )
}
