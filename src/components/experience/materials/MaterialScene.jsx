import { forwardRef } from 'react'
import { Link } from 'react-router-dom'

const MaterialScene = forwardRef(function MaterialScene(_props, ref) {
  return (
    <article ref={ref} className="material-scene" data-mat-scene>
      <div className="mat-ghost" data-mat-ghost aria-hidden="true" />

      <div className="mat-overlay mat-overlay--gradient" aria-hidden="true" />
      <div className="mat-overlay mat-overlay--noise" aria-hidden="true" />
      <div className="mat-overlay mat-overlay--glow" data-mat-glow aria-hidden="true" />

      <div className="material-scene__layout">
        {/* Left box — all text content */}
        <div className="mat-content">
          <div className="mat-content__panel">
            <header className="material-motion__intro">
              <span className="material-motion__eyebrow">Material Library</span>
              <h2 className="material-motion__title">Material Motion</h2>
            </header>

            <div className="mat-content__scroll">
              <div className="mat-content__top" data-mat-fade>
                <span className="mat-content__index" data-mat-index aria-hidden="true">01</span>
                <span className="mat-content__badge" data-mat-badge />
              </div>

              <p className="mat-content__category" data-mat-category data-mat-fade />
              <h3 className="mat-content__product" data-mat-product data-mat-split />
              <p className="mat-content__desc" data-mat-desc data-mat-fade />

              <div className="mat-content__specs" data-mat-specs />
              <div className="mat-content__details" data-mat-details />
              <div className="mat-content__features" data-mat-features />
              <blockquote className="mat-content__quote" data-mat-quote data-mat-fade />

              <Link to="/materials" className="mat-content__cta" data-mat-cta data-cursor data-mat-fade>
                Explore Material <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Right box — cinematic image */}
        <div className="mat-visual" data-mat-visual data-cursor-explore>
          <div className="mat-visual__panel">
            <div className="mat-visual__frame" data-mat-frame>
              <div className="mat-visual__layer mat-visual__layer--a" data-mat-image-a>
                <img src="" alt="" decoding="async" />
              </div>
              <div className="mat-visual__layer mat-visual__layer--b" data-mat-image-b>
                <img src="" alt="" decoding="async" />
              </div>
              <div className="mat-visual__glass" aria-hidden="true" />
              <div className="mat-visual__shine" aria-hidden="true" />
              <div className="mat-visual__ambient" data-mat-float aria-hidden="true" />
            </div>
            <span className="mat-visual__hint" aria-hidden="true">Explore</span>
          </div>
        </div>
      </div>
    </article>
  )
})

export default MaterialScene
