import MainLayout from '../layouts/MainLayout'
import ExperienceHero from '../components/experience/ExperienceHero'
import ImmersiveStory from '../components/experience/ImmersiveStory'
import PhilosophyReveal from '../components/experience/PhilosophyReveal'
import MaterialMotion from '../components/experience/MaterialMotion'
import LivingSpaces from '../components/experience/LivingSpaces'
import AnimatedProcess from '../components/experience/AnimatedProcess'
import DynamicGallery from '../components/experience/DynamicGallery'
import CaseStories from '../components/experience/CaseStories'
import EmotionalTestimonials from '../components/experience/EmotionalTestimonials'
import InteractiveContact from '../components/experience/InteractiveContact'
import { homeHero1 } from '../data/images'

export default function Home() {
  return (
    <MainLayout
      description="Sankan Interiors — premium interior design, modular kitchen, and Century Ply solutions in Tenkasi, Tamil Nadu. An immersive experience in spatial architecture."
      image={homeHero1}
      keywords="interior design Tenkasi, modular kitchen Tamil Nadu, Century Ply, luxury villa interiors, Sankan Interiors"
    >
      <ExperienceHero />
      <ImmersiveStory />
      <PhilosophyReveal />
      <MaterialMotion />
      <LivingSpaces />
      <AnimatedProcess />
      <DynamicGallery />
      <CaseStories />
      <EmotionalTestimonials />
      <InteractiveContact />
    </MainLayout>
  )
}
