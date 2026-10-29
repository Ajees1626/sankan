import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import MainLayout from '../layouts/MainLayout'
import PageHero from '../components/common/PageHero'
import ProjectCard from '../components/projects/ProjectCard'
import useReveal from '../hooks/useReveal'
import { projectImg, pageHeroes } from '../data/images'
import { projects, projectFilters } from '../data/projects'

export default function Projects() {
  const [filter, setFilter] = useState('All')
  const ref = useRef(null)
  useReveal(ref, { trigger: '.filter-bar', stagger: 0.12 })

  const filtered = filter === 'All' ? projects : projects.filter((p) => p.category === filter)

  return (
    <MainLayout title="Projects" description="Explore our portfolio of premium interior design projects.">
      <PageHero
        title="Our Projects"
        subtitle="Portfolio"
        image={projectImg(1)}
      >
        Every project tells a story of craftsmanship, innovation, and luxury.
      </PageHero>

      <section ref={ref} className="page-section page-section--tight-top bg-surface">
        <div className="container-wide">
          <div className="filter-bar" data-reveal>
            {projectFilters.map((f) => (
              <button key={f} type="button" onClick={() => setFilter(f)} className={`filter-pill ${filter === f ? 'is-active' : ''}`} data-cursor>
                {f}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={filter}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              {filtered.map((project) => (
                <div key={project.id} data-reveal>
                  <ProjectCard project={project} />
                </div>
              ))}
            </motion.div>
          </AnimatePresence>

          {filtered.length === 0 && (
            <p className="section-lead text-center" style={{ padding: '4rem 0' }}>No projects found in this category.</p>
          )}
        </div>
      </section>
    </MainLayout>
  )
}
