import { MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Education from './components/Education'
import Contact from './components/Contact'
import ScrollProgress from './components/ScrollProgress'
import BackToTop from './components/BackToTop'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#080c14] text-slate-100 overflow-x-hidden">
        <ScrollProgress />
        <Navbar />
        <main>
          <Hero />
          <About />
          <Experience />
          <Projects />
          <Skills />
          <Education />
          <Contact />
        </main>
        <BackToTop />
        <footer className="border-t border-white/[0.05] py-8 text-center">
          <p className="text-slate-600 text-sm font-mono">
            Designed &amp; built by{' '}
            <span className="text-slate-500">Rohan Sangal</span>
            {' '}· {new Date().getFullYear()}
          </p>
        </footer>
      </div>
    </MotionConfig>
  )
}
