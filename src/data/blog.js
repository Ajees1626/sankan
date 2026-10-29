import { projectImg } from './images'

export const blogPosts = [
  {
    id: 'modular-kitchen-trends-2026',
    title: 'Modular Kitchen Trends for 2026',
    excerpt: 'Discover the latest trends in modular kitchen design — from handleless cabinets to smart storage solutions.',
    date: '15 Mar 2026',
    category: 'Kitchen',
    image: projectImg(4),
    content: 'The modular kitchen landscape continues to evolve with smart integrations, sustainable materials, and minimalist aesthetics leading the way in 2026...',
  },
  {
    id: 'interior-color-palettes',
    title: 'Choosing the Right Color Palette',
    excerpt: 'How to select interior colors that create harmony, warmth, and a sense of luxury in your home.',
    date: '28 Feb 2026',
    category: 'Design',
    image: projectImg(2),
    content: 'Color is one of the most powerful tools in interior design. The right palette can transform a space from ordinary to extraordinary...',
  },
  {
    id: 'small-space-design',
    title: 'Maximizing Small Spaces',
    excerpt: 'Expert tips for making compact apartments feel spacious, functional, and beautifully designed.',
    date: '10 Feb 2026',
    category: 'Tips',
    image: projectImg(6),
    content: 'Living in a compact space does not mean compromising on style. With clever design strategies, even the smallest homes can feel expansive...',
  },
  {
    id: 'material-guide-2026',
    title: 'Premium Materials Guide',
    excerpt: 'A comprehensive guide to choosing the right materials for your interior project — plywood, laminates, and hardware.',
    date: '22 Jan 2026',
    category: 'Materials',
    image: projectImg(8),
    content: 'Selecting the right materials is crucial for durability and aesthetics. Here is our expert guide to premium interior materials...',
  },
]

export function getBlogById(id) {
  return blogPosts.find((b) => b.id === id)
}
