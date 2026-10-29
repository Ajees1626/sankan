import { pageHeroes } from '../data/images'
import { Link } from 'react-router-dom'
import MainLayout from '../layouts/MainLayout'
import PageHero from '../components/common/PageHero'
import { blogPosts } from '../data/blog'

export default function Blog() {
  return (
    <MainLayout title="Blog" description="Interior design tips, kitchen ideas, and color trends.">
      <PageHero title="Blog" subtitle="Insights" image={pageHeroes.blog} />

      <section className="page-section bg-surface">
        <div className="container-wide grid-2">
          {blogPosts.map((post) => (
            <Link key={post.id} to={`/blog/${post.id}`} className="page-card" style={{ textDecoration: 'none', color: 'inherit' }} data-cursor>
              <div className="img-layer" style={{ aspectRatio: '16/9' }}>
                <img src={post.image} alt={post.title} loading="lazy" />
              </div>
              <div style={{ padding: '2rem' }}>
                <div style={{ display: 'flex', gap: '1rem', fontSize: '0.75rem', color: '#9A9AA8', marginBottom: '0.75rem' }}>
                  <span style={{ color: '#7B6CF6', textTransform: 'uppercase', letterSpacing: '0.15em' }}>{post.category}</span>
                  <span>{post.date}</span>
                </div>
                <h3 className="font-display" style={{ fontSize: '1.5rem', color: '#1C1D22', lineHeight: 1.2 }}>{post.title}</h3>
                <p className="section-lead" style={{ marginTop: '0.75rem', fontSize: '0.9375rem' }}>{post.excerpt}</p>
                <span style={{ display: 'inline-block', marginTop: '1rem', fontSize: '10px', letterSpacing: '0.25em', textTransform: 'uppercase', color: '#7B6CF6' }}>Read More →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </MainLayout>
  )
}
