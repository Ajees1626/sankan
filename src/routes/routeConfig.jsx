import Home from '../pages/Home'
import About from '../pages/About'
import Services from '../pages/Services'
import ServiceDetail from '../pages/ServiceDetail'
import Projects from '../pages/Projects'
import ProjectDetail from '../pages/ProjectDetail'
import OngoingProjects from '../pages/OngoingProjects'
import OngoingDetail from '../pages/OngoingDetail'
import Process from '../pages/Process'
import Materials from '../pages/Materials'
import Testimonials from '../pages/Testimonials'
import Gallery from '../pages/Gallery'
import Blog from '../pages/Blog'
import BlogDetail from '../pages/BlogDetail'
import FAQ from '../pages/FAQ'
import Contact from '../pages/Contact'
import NotFound from '../pages/NotFound'

export const routeConfig = [
  { path: '/', element: <Home /> },
  { path: '/about', element: <About /> },
  { path: '/services', element: <Services /> },
  { path: '/services/:id', element: <ServiceDetail /> },
  { path: '/projects', element: <Projects /> },
  { path: '/projects/:id', element: <ProjectDetail /> },
  { path: '/ongoing-projects', element: <OngoingProjects /> },
  { path: '/ongoing-projects/:id', element: <OngoingDetail /> },
  { path: '/process', element: <Process /> },
  { path: '/materials', element: <Materials /> },
  { path: '/testimonials', element: <Testimonials /> },
  { path: '/gallery', element: <Gallery /> },
  { path: '/blog', element: <Blog /> },
  { path: '/blog/:id', element: <BlogDetail /> },
  { path: '/faq', element: <FAQ /> },
  { path: '/contact', element: <Contact /> },
  { path: '*', element: <NotFound /> },
]
