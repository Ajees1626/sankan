export default function PageHero({ title, subtitle, image, children }) {
  const hasImage = Boolean(image)
  const altText = title ? `${title} — Sankan Interiors` : 'Sankan Interiors'

  return (
    <section className={`page-hero ${hasImage ? 'page-hero--image' : ''}`}>
      {hasImage && (
        <>
          <img src={image} alt={altText} className="page-hero__bg" loading="eager" />
          <div className="page-hero__overlay" />
          <div className="noise-overlay" style={{ opacity: 0.05 }} />
        </>
      )}
      <div className="container-wide page-hero__inner">
        <div className={hasImage ? 'page-hero__inner--light' : 'page-hero__inner--dark'}>
          {subtitle && <span className="page-hero__label">{subtitle}</span>}
          <h1 className="page-hero__title">{title}</h1>
          {children && <div className="page-hero__desc">{children}</div>}
        </div>
      </div>
    </section>
  )
}
