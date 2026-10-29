# SANKAN — Premium Interior & Modular Kitchen Website

A world-class luxury frontend for **Sankan**, an Interior Design and Modular Kitchen company. Built with React, Vite, Tailwind CSS, GSAP, Lenis, and Framer Motion.

## Tech Stack

- **React 19** + **Vite 6**
- **Tailwind CSS 4**
- **GSAP** + ScrollTrigger
- **Lenis** (smooth scrolling)
- **Framer Motion** (page transitions, accordions)
- **Swiper.js** (sliders)
- **React Router DOM**
- **usePageMeta** hook (SEO title & description)

## Getting Started

```bash
cd frontend
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## Build

```bash
npm run build
npm run preview
```

## Pages

| Page | Route |
|------|-------|
| Home | `/` |
| About | `/about` |
| Services | `/services` |
| Service Detail | `/services/:id` |
| Projects | `/projects` |
| Project Detail (Case Study) | `/projects/:id` |
| Ongoing Projects | `/ongoing-projects` |
| Ongoing Detail | `/ongoing-projects/:id` |
| Process | `/process` |
| Materials | `/materials` |
| Testimonials | `/testimonials` |
| Gallery | `/gallery` |
| Blog | `/blog` |
| Blog Detail | `/blog/:id` |
| FAQ | `/faq` |
| Contact | `/contact` |

## Design Features

- Premium loader with logo reveal
- Glass morphism navigation with mega menu
- Luxury custom cursor
- GSAP scroll-triggered animations
- Lenis smooth scrolling
- Case study style project cards
- Animated progress bars for ongoing projects
- Interactive before/after slider
- Masonry gallery with lightbox
- Page transition animations

## Folder Structure

```
src/
├── animations/
├── components/
│   ├── common/
│   ├── home/
│   └── projects/
├── contexts/
├── data/
├── hooks/
├── layouts/
├── pages/
├── routes/
└── styles/
```

## Notes

- Frontend only — uses mock data in `src/data/`
- Replace placeholder images with Cloudinary URLs when backend is ready
- Admin panel requires Flask + MySQL backend (not included)
