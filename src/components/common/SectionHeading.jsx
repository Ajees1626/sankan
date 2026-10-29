export default function SectionHeading({ subtitle, title, align = 'center', light = false }) {
  return (
    <div style={{
      maxWidth: '42rem',
      marginBottom: '3rem',
      textAlign: align === 'center' ? 'center' : 'left',
      marginLeft: align === 'center' ? 'auto' : undefined,
      marginRight: align === 'center' ? 'auto' : undefined,
    }}>
      {subtitle && (
        <span className="page-hero__label" style={{ marginBottom: '1rem' }}>{subtitle}</span>
      )}
      <h2 className="section-title" style={{
        color: light ? '#F6F5F4' : '#1C1D22',
        marginBottom: 0,
        textAlign: align === 'center' ? 'center' : 'left',
      }}>
        {title}
      </h2>
    </div>
  )
}
