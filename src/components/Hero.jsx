import { lazy, Suspense } from 'react'
import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, Download, ArrowDown } from 'lucide-react'
import { FlipLetters, RevealWords, RotatingWord } from './ui/AnimatedText'

const HeroScene = lazy(() => import('./three/HeroScene'))

// CUSTOMIZE: Update these links as needed
const LINKS = [
  { label: 'GitHub', href: 'https://github.com/rohansangal1', icon: Github },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/rohan-sangal-3a86b1242', icon: Linkedin },
  { label: 'Email', href: 'mailto:rohan.ss.sangal@gmail.com', icon: Mail },
]

const ROLES = ['Software Engineer', 'ML Engineer', 'Full-Stack Developer', 'Builder']

const fadeUp = (delay) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.2, 0.8, 0.2, 1] },
})

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex flex-col overflow-hidden bg-black">
      {/* 3D background */}
      <div className="absolute inset-0">
        <Suspense fallback={null}>
          <HeroScene />
        </Suspense>
      </div>
      <div className="absolute inset-0 hero-vignette pointer-events-none" />

      <div className="relative z-10 flex-1 flex items-center max-w-6xl mx-auto w-full px-6 pt-24 pb-8 pointer-events-none">
        <div className="max-w-2xl pointer-events-auto">
          <motion.div {...fadeUp(0.1)} className="mb-5">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-brand-light/50 bg-brand/20 text-brand-text text-sm font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-text animate-pulse" />
              CS @ University of Maryland · Class of 2028
            </span>
          </motion.div>

          <motion.p {...fadeUp(0.15)} className="text-xl sm:text-2xl font-semibold text-neutral-300 mb-2">
            Hey, I'm
          </motion.p>
          <h1 className="text-[clamp(3rem,8vw,5.25rem)] font-extrabold leading-[0.95] tracking-tight text-white text-glow select-none">
            <FlipLetters text="Rohan" delay={0.25} stagger={0.05} />
            <br />
            <FlipLetters text="Sangal" delay={0.5} stagger={0.05} className="text-brand-text" />
          </h1>

          <motion.p {...fadeUp(0.9)} className="mt-4 text-2xl sm:text-3xl font-semibold text-neutral-200">
            <RotatingWord words={ROLES} />
          </motion.p>

          {/* CUSTOMIZE: hero intro copy */}
          <div className="mt-4 space-y-3 text-base sm:text-lg max-w-xl leading-relaxed">
            <p className="text-neutral-200">
              <RevealWords
                text="I'm a software engineer drawn to applied AI and machine learning: taking models out of notebooks and turning them into products people actually use."
                delay={1.05}
              />
            </p>
            <p className="text-neutral-400">
              <RevealWords
                text="Most recently at Zeplyn AI, I built LLM pipelines and chatbot tools for an AI meeting assistant used by wealth management firms. Before that, I helped launch the racing app at Runnon (now ALLEYKAT) to 150+ sign-ups and built ML models for crime forecasting and medical imaging."
                delay={1.6}
                stagger={0.015}
              />
            </p>
          </div>

          <motion.div {...fadeUp(2.2)} className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="/resume.pdf"
              download="Rohan_Sangal_Resume.pdf"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-brand text-white font-semibold text-sm hover:bg-brand-light transition-colors shadow-lg shadow-brand/40"
            >
              <Download size={16} />
              Download Resume
            </a>
            <div className="flex items-center gap-2 ml-1">
              {LINKS.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('mailto:') ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="p-2.5 rounded-full border border-white/15 text-neutral-300 hover:border-brand-text hover:text-brand-text hover:scale-110 transition-all"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Hand-off into the rest of the page */}
      <div className="relative z-10 flex justify-center px-6 pb-10">
        <motion.a
          href="#experience"
          {...fadeUp(2.6)}
          className="group flex flex-col items-center gap-2 text-center"
        >
          <span className="text-xl sm:text-2xl font-extrabold tracking-tight text-white group-hover:text-brand-text transition-colors">
            See some of my work below!
          </span>
          <motion.span
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            className="p-2 rounded-full border border-brand-text/50 text-brand-text group-hover:bg-brand group-hover:text-white transition-colors"
          >
            <ArrowDown size={18} />
          </motion.span>
        </motion.a>
      </div>
    </section>
  )
}
