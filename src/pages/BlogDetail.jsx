import { useParams, Link } from 'react-router-dom'
import MainLayout from '../layouts/MainLayout'
import MagneticButton from '../components/common/MagneticButton'
import { getBlogById } from '../data/blog'
import NotFound from './NotFound'

export default function BlogDetail() {
  const { id } = useParams()
  const post = getBlogById(id)

  if (!post) return <NotFound />

  return (
    <MainLayout title={post.title} description={post.excerpt} image={post.image} type="article">
      <section className="page-hero page-hero--image">
        <img src={post.image} alt={post.title} className="page-hero__bg" />
        <div className="page-hero__overlay" />
        <div className="container-wide page-hero__inner page-hero__inner--light">
          <span className="page-hero__label">{post.category}</span>
          <h1 className="page-hero__title">{post.title}</h1>
          <p className="page-hero__desc" style={{ fontSize: '0.875rem' }}>{post.date} · {post.author}</p>
        </div>
      </section>

      <section className="page-section bg-surface">
        <div className="container-wide max-w-3xl">
          <p className="font-display" style={{ fontSize: '1.25rem', fontStyle: 'italic', color: '#6B6B78', marginBottom: '2rem', lineHeight: 1.7 }}>{post.excerpt}</p>
          <div className="section-lead" style={{ fontSize: '1.0625rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <p>{post.content}</p>
            <p>At Sankan, we believe that great interior design starts with understanding your unique lifestyle and preferences.</p>
            <p>Whether you&apos;re planning a modular kitchen, a complete home makeover, or a single room renovation, our process ensures transparency, quality, and on-time delivery.</p>
          </div>
          <div style={{ marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid #E7E4E1', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
            <Link to="/blog" style={{ fontSize: '10px', letterSpacing: '0.25em', textTransform: 'uppercase', color: '#7B6CF6', textDecoration: 'none' }}>← Back to Blog</Link>
            <MagneticButton to="/contact" style={{ fontSize: '10px', padding: '0.75rem 1.5rem' }}>Get Expert Advice</MagneticButton>
          </div>
        </div>
      </section>
    </MainLayout>
  )
}
