import { MotionConfig } from 'motion/react'
import { About } from './components/About'
import { Contact } from './components/Contact'
import { Experience } from './components/Experience'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Navbar } from './components/Navbar'
import { Projects } from './components/Projects'
import { Skills } from './components/Skills'
import { Grain } from './components/ui/Grain'
import { ScrollProgress } from './components/ui/ScrollProgress'
import { useLenis } from './hooks/useLenis'

export default function App() {
  useLenis()

  return (
    <MotionConfig reducedMotion="user">
      <Grain />
      <ScrollProgress />
      <Navbar />
      <main id="main" tabIndex={-1} className="focus:outline-none">
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  )
}
