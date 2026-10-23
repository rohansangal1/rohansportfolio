import { MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Education from './components/Education'
import BackToTop from './components/BackToTop'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-black text-neutral-200 overflow-x-hidden">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Experience />
          <Projects />
          <Skills />
          <Education />
        </main>
        <BackToTop />
        <footer className="border-t border-white/10 py-10 text-center">
          <p className="font-display text-brand-text text-3xl tracking-wider mb-2">RS</p>
          <p className="text-neutral-500 text-sm">
            Designed &amp; built by <span className="text-neutral-300">Rohan Sangal</span> · {new Date().getFullYear()}
          </p>
        </footer>
      </div>
    </MotionConfig>
  )
}
