import { MotionConfig } from 'framer-motion'
import BootScreen from './components/BootScreen'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Education from './components/Education'
import { PROFILE } from './data'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[110] focus:px-4 focus:py-2 focus:bg-accent focus:text-white focus:rounded"
      >
        Skip to main content
      </a>
      <BootScreen />
      <div aria-hidden="true" className="fixed inset-0 page-bg pointer-events-none z-0" />
      <div className="relative z-10 min-h-screen text-ink">
        <Navbar />
        <main id="main">
          <Hero />
          <About />
          <Experience />
          <Projects />
          <Skills />
          <Education />
        </main>
        <footer className="border-t border-white/10 py-8 pb-24 lg:pb-8 text-center font-mono text-xs text-muted">
          © {new Date().getFullYear()} {PROFILE.name}
        </footer>
      </div>
    </MotionConfig>
  )
}
