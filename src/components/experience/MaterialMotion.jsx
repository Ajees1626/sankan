import { useRef } from 'react'
import { materialExperiences, LIGHT_BACKGROUNDS } from '../../data/materialsExperience'
import useMaterialAnimation from '../../hooks/useMaterialAnimation'
import MaterialScene from './materials/MaterialScene'
import MaterialProgress from './materials/MaterialProgress'
import '../../styles/material-motion.css'

export default function MaterialMotion() {
  const sectionRef = useRef(null)
  const sceneRef = useRef(null)
  const activeIndex = useMaterialAnimation(sectionRef, sceneRef, materialExperiences)
  const activeMaterial = materialExperiences[activeIndex]
  const isLight = LIGHT_BACKGROUNDS.includes(activeMaterial?.bg)

  return (
    <section
      ref={sectionRef}
      className="material-motion-experience"
      id="materials"
      data-mat-theme={isLight ? 'light' : 'dark'}
      aria-label="Material library experience"
    >
      <div className="material-motion__pin">
        <div className="material-motion__top-shape" aria-hidden="true">
          <svg
            className="material-motion__top-curve"
            viewBox="0 0 1440 48"
            preserveAspectRatio="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M0,48 L0,20 C480,4 960,4 1440,20 L1440,48 Z" />
          </svg>
          <span className="material-motion__top-line" />
          <span className="material-motion__top-orb" />
        </div>

        <div className="material-motion__stage">
          <div className="material-motion__bg-morph" aria-hidden />
          <div className="material-motion__grain" aria-hidden />

          <MaterialScene ref={sceneRef} />

          <MaterialProgress
            materials={materialExperiences}
            activeIndex={activeIndex}
            isLight={isLight}
          />

          <p className="material-motion__counter" aria-live="polite">
            {String(activeIndex + 1).padStart(2, '0')} / {String(materialExperiences.length).padStart(2, '0')}
          </p>
        </div>
      </div>

      <div className="material-motion__scroll-track" aria-hidden>
        {materialExperiences.map((m) => (
          <div key={m.id} className="mat-scroll-step" data-step={m.id} />
        ))}
      </div>
    </section>
  )
}
