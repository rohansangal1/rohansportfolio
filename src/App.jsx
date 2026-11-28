import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Education from './components/Education'
import Contact from './components/Contact'
import ResearchPage from './components/ResearchPage'

/**
 * Fade `.reveal` elements in as they scroll into view. A MutationObserver picks up elements
 * added after the first render (re-renders, hot reloads), so nothing is left stuck invisible.
 */
function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible')
            io.unobserve(e.target)
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    )
    const observeAll = () =>
      document.querySelectorAll('.reveal:not(.is-visible)').forEach((el) => io.observe(el))
    observeAll()
    const mo = new MutationObserver(observeAll)
    mo.observe(document.getElementById('root'), { childList: true, subtree: true })
    return () => {
      io.disconnect()
      mo.disconnect()
    }
  }, [])
}

// Tiny path-based routing: the site is one page plus a separate /research page.
const isResearch = /^\/research\/?$/i.test(window.location.pathname)

export default function App() {
  useReveal()
  if (isResearch) {
    return (
      <>
        <div aria-hidden="true" className="grain" />
        <Navbar />
        <main id="main" className="relative">
          <ResearchPage />
        </main>
      </>
    )
  }
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:bg-ivory focus:px-4 focus:py-2 focus:text-night"
      >
        Skip to main content
      </a>
      <div aria-hidden="true" className="grain" />
      <Navbar />
      <main id="main" className="relative">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>
    </>
  )
}
