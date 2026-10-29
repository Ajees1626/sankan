export default function MaterialProgress({ materials, activeIndex, isLight = false }) {
  const progress = materials.length > 0
    ? ((activeIndex + 1) / materials.length) * 100
    : 0

  return (
    <nav
      className={`mat-progress${isLight ? ' is-light' : ''}`}
      aria-label={`Material ${activeIndex + 1} of ${materials.length}`}
      style={{ '--mat-progress': `${progress}%` }}
    >
      <span className="mat-progress__line" aria-hidden="true">
        <span className="mat-progress__fill" style={{ height: `${progress}%` }} />
      </span>

      <ol className="mat-progress__list">
        {materials.map((m, i) => (
          <li
            key={m.id}
            className={i === activeIndex ? 'is-active' : ''}
            aria-current={i === activeIndex ? 'step' : undefined}
          >
            <span className="mat-progress__dot" aria-hidden="true" />
            <span className="mat-progress__label">{m.name}</span>
          </li>
        ))}
      </ol>

      <span className="mat-progress__count" aria-hidden="true">
        {String(activeIndex + 1).padStart(2, '0')}
      </span>
    </nav>
  )
}
