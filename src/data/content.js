import { projectImg, extraImg } from './images'

export const faqs = [
  { q: 'How long does a typical interior project take?', a: 'Project timelines vary based on scope. A modular kitchen takes 4-6 weeks, while a complete home interior may take 3-6 months. We provide detailed timelines during consultation.' },
  { q: 'Do you offer free consultation?', a: 'Yes, we offer a complimentary initial consultation where our designers understand your requirements, budget, and preferences.' },
  { q: 'What warranty do you provide?', a: 'We provide a 10-year warranty on modular products and 5 years on hardware. All warranties are documented at handover.' },
  { q: 'Can I see 3D designs before execution?', a: 'Absolutely. We create photorealistic 3D renders for every project. Revisions are included until you are completely satisfied.' },
  { q: 'Do you work outside Tenkasi?', a: 'Yes, we serve clients across Tamil Nadu including Chennai, Madurai, Coimbatore, Tirunelveli, and surrounding areas.' },
  { q: 'What brands of materials do you use?', a: 'We partner with premium brands including Hettich, Hafele, Century Ply, Greenlam, Ebco, and Asian Paints.' },
  { q: 'How is pricing structured?', a: 'Pricing depends on area, materials selected, and design complexity. We provide transparent quotations with no hidden costs.' },
  { q: 'Can I visit your showroom?', a: 'Yes, our showroom is open Monday-Saturday, 10 AM to 7 PM. Walk-ins are welcome, but appointments ensure dedicated attention.' },
]

export const materialsData = [
  {
    id: 'hettich',
    name: 'Hettich',
    logo: 'Hettich',
    features: ['German engineering', 'Soft-close technology', 'Lifetime durability', 'Wide product range'],
    warranty: '10 Years',
    colors: ['Chrome', 'Matte Black', 'Brushed Nickel', 'Antique Bronze'],
    catalog: '#',
    image: projectImg(4),
  },
  {
    id: 'hafele',
    name: 'Hafele',
    logo: 'Hafele',
    features: ['Premium fittings', 'Innovative solutions', 'International standards', 'Modular systems'],
    warranty: '8 Years',
    colors: ['Silver', 'Black', 'White', 'Gold'],
    catalog: '#',
    image: projectImg(10),
  },
  {
    id: 'century-ply',
    name: 'Century Ply',
    logo: 'Century Ply',
    features: ['BWP grade plywood', 'Termite resistant', 'ISI certified', 'Eco-friendly'],
    warranty: '15 Years',
    colors: ['Natural', 'Walnut', 'Teak', 'White Oak'],
    catalog: '#',
    image: projectImg(9),
  },
  {
    id: 'greenlam',
    name: 'Greenlam',
    logo: 'Greenlam',
    features: ['Anti-bacterial surfaces', 'Scratch resistant', 'Designer textures', 'Fire retardant'],
    warranty: '10 Years',
    colors: ['100+ options'],
    catalog: '#',
    image: projectImg(5),
  },
  {
    id: 'ebco',
    name: 'Ebco',
    logo: 'Ebco',
    features: ['Indian manufacturing', 'Cost effective', 'Wide distribution', 'Quality tested'],
    warranty: '5 Years',
    colors: ['Standard range'],
    catalog: '#',
    image: projectImg(7),
  },
  {
    id: 'asian-paints',
    name: 'Asian Paints',
    logo: 'Asian Paints',
    features: ['Premium finishes', 'Color consultancy', 'Washable coatings', 'Low VOC'],
    warranty: '5 Years',
    colors: ['Unlimited via Color Bank'],
    catalog: '#',
    image: projectImg(6),
  },
]

export const team = [
  { name: 'Sankar A.', role: 'Founder & CEO', image: extraImg(14) },
  { name: 'Anitha S.', role: 'Head of Design', image: extraImg(15) },
  { name: 'Kumar R.', role: 'Project Manager', image: projectImg(11) },
  { name: 'Deepa M.', role: 'Senior Designer', image: projectImg(12) },
]

export const achievements = [
  { year: '2025', title: 'Best Interior Design Firm — South Tamil Nadu' },
  { year: '2024', title: '150+ Projects Milestone' },
  { year: '2023', title: 'Hettich Authorized Partner' },
  { year: '2022', title: 'ISO 9001:2015 Certified' },
]

export const instagramPosts = [
  projectImg(1),
  projectImg(4),
  projectImg(2),
  projectImg(5),
  projectImg(6),
  projectImg(3),
]
