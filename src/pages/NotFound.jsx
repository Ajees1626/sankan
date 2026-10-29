import MainLayout from '../layouts/MainLayout'
import MagneticButton from '../components/common/MagneticButton'

export default function NotFound() {
  return (
    <MainLayout title="Page Not Found" description="The page you are looking for does not exist." noIndex>
      <section className="page-section bg-surface" style={{ minHeight: '70vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div className="text-center">
          <p className="font-display" style={{ fontSize: 'clamp(5rem, 15vw, 10rem)', color: 'rgba(123,108,246,0.2)', lineHeight: 1 }}>404</p>
          <h1 className="section-title" style={{ marginTop: '1rem' }}>Page Not Found</h1>
          <p className="section-lead" style={{ marginTop: '1rem', maxWidth: '24rem', marginLeft: 'auto', marginRight: 'auto' }}>
            The page you&apos;re looking for doesn&apos;t exist or has been moved.
          </p>
          <div className="mt-8">
            <MagneticButton to="/">Back to Home</MagneticButton>
          </div>
        </div>
      </section>
    </MainLayout>
  )
}
