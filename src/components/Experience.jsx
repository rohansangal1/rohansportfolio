import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence, useInView, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight, LayoutGrid, GalleryHorizontal, MapPin, Pause, Play, Maximize2, X, ExternalLink } from 'lucide-react'
import SectionHeading from './ui/SectionHeading'
import { RevealWords } from './ui/AnimatedText'

const AUTOPLAY_MS = 7000

// CUSTOMIZE: `website` is a full URL (e.g. 'https://example.com'). `logo` is a path to an
// image in /public (e.g. '/logos/zeplyn.png'). Leave either empty to hide it; cards
// without a logo show the company's initials instead.
const EXPERIENCES = [
  {
    company: 'Zeplyn AI',
    role: 'Software Engineer Intern',
    period: 'Jun 2026 – Aug 2026',
    location: 'New York City, NY',
    type: 'AI · Full-Stack',
    accent: '#4f7bff',
    website: '',
    logo: '',
    tech: ['Python', 'Django', 'React', 'TypeScript', 'Playwright', 'GitHub Actions', 'LLMs'],
    points: [
      'Developed an automated LLM pipeline leveraging Playwright test screenshots to keep the internal knowledge base synced with product changes via GitHub Actions, cutting weekly newsletter drafting time 25–50% for marketing.',
      'Shipped client-requested full-stack features including meeting reprocessing to support changing meeting types for the AI Meeting Assistant across wealth management firms, using Python, Django, React, and TypeScript.',
      'Built LLM tools extending the AI chatbot, including on-demand Excel generation that exports any user-requested data as downloadable .xlsx files, and page-aware chat suggestions tailored to the client and meeting views.',
    ],
  },
  {
    company: 'Runnon',
    renamed: 'now ALLEYKAT',
    role: 'Software Engineer Intern',
    period: 'Jun 2025 – Sep 2025',
    location: 'New York City, NY',
    type: 'Startup · Web',
    accent: '#f59e0b',
    website: '',
    logo: '',
    tech: ['React.js', 'Tailwind CSS', 'Node.js'],
    points: [
      'Collaborated with startup founders to build the landing page and product feature pages for Runnon’s August 2025 launch of its GPS-timed racing app for run clubs and communities, driving 150+ user sign-ups in the first month.',
      'Implemented responsive interface elements and usability improvements across desktop and mobile views using React.js, Tailwind CSS, and Node.js, optimizing landing-page images to preserve load speed across screen sizes.',
    ],
  },
  {
    company: 'Gardian AI · Sciframe IO',
    role: 'Software Engineer Intern',
    period: 'Jul 2024 – Sep 2024',
    location: 'Austin, TX',
    type: 'ML · Civic Tech',
    accent: '#a855f7',
    website: '',
    logo: '',
    tech: ['Python', 'GeoPandas', 'Shapely', 'Matplotlib', 'Seaborn', 'Scikit-learn'],
    points: [
      'Processed 10+ years of Philadelphia Police and U.S. Census ACS data across 1,300+ block groups using GeoPandas and Shapely, running correlation analysis with Matplotlib and Seaborn to select features for crime-risk forecasting.',
      'Built an ML pipeline using regression models on thousands of records to predict crime across Philadelphia GEOIDs.',
    ],
  },
  {
    company: 'Voxomos Systems',
    role: 'Software Engineer Intern',
    period: 'Jun 2023 – Sep 2023',
    location: 'Uttar Pradesh, India',
    type: 'Computer Vision',
    accent: '#22c55e',
    website: '',
    logo: '',
    tech: ['Python', 'OpenCV', 'Google Cloud Vision', 'pytesseract', 'Transformers'],
    points: [
      'Designed and implemented a computer vision OCR pipeline in Python and OpenCV to extract text and tables from 1,000+ scanned reports and forms, applying denoising, deskewing, and table-cell detection to handle noisy scans.',
      'Integrated Google Cloud Vision API and transformer-based OCR models into the pipeline, using Cloud Vision and pytesseract for printed text and transformers fine-tuned on the IAM handwriting dataset for handwritten forms.',
      'Developed automated table-to-CSV conversion algorithms that mapped OCR text into rows and columns using grids built from detected table lines, reducing manual data entry by 3–5 hours per dataset for the internal team.',
    ],
  },
  {
    company: 'Inspirit AI',
    role: 'Student Researcher & AI Ambassador',
    period: 'Jun 2022 – May 2023',
    location: 'Palo Alto, CA',
    type: 'Research · ML',
    accent: '#3b82f6',
    website: '',
    logo: '',
    tech: ['TensorFlow', 'Keras', 'VGG16', 'MobileNet', 'Transfer Learning'],
    points: [
      'Co-developed a VGG16 transfer learning classifier to identify types of skin lesions from dermoscopic images.',
      'Trained a MobileNet transfer learning classifier to identify glioma, meningioma, and pituitary tumors across 7,000+ MRI scans with 98.2% accuracy; authored a research paper documenting the experimental design and results.',
    ],
  },
]

const COUNT = EXPERIENCES.length

function CompanyMark({ exp, size = 'md' }) {
  const dims = size === 'lg' ? 'w-16 h-16 text-xl' : 'w-12 h-12 text-base'
  if (exp.logo) {
    return (
      <div className={`${dims} flex-shrink-0 rounded-md bg-white p-1.5 flex items-center justify-center`}>
        <img src={exp.logo} alt={`${exp.company} logo`} className="max-w-full max-h-full object-contain" />
      </div>
    )
  }
  const initials = exp.company
    .split(/[\s·]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
  return (
    <div
      className={`${dims} flex-shrink-0 rounded-md flex items-center justify-center font-display tracking-wider`}
      style={{ background: `${exp.accent}26`, color: exp.accent, border: `1px solid ${exp.accent}55` }}
      aria-hidden="true"
    >
      {initials}
    </div>
  )
}

function ExperienceCard({ exp, animateText = false, expanded = false }) {
  return (
    <article className="group relative h-full rounded-md bg-surface border border-white/5 overflow-hidden">
      <div className="absolute left-0 top-0 bottom-0 w-1" style={{ background: exp.accent }} />
      <div className={expanded ? 'p-7 sm:p-10 pl-8 sm:pl-12' : 'p-6 sm:p-8 pl-7 sm:pl-10'}>
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span
            className="text-[11px] font-bold uppercase tracking-[0.2em] px-2 py-1 rounded-sm"
            style={{ background: `${exp.accent}22`, color: exp.accent }}
          >
            {exp.type}
          </span>
          <span className="flex items-center gap-3 text-sm font-medium text-neutral-400">
            {exp.period}
            {!expanded && (
              <Maximize2
                size={15}
                className="text-neutral-600 group-hover:text-white transition-colors"
                aria-hidden="true"
              />
            )}
          </span>
        </div>

        <div className="flex items-center gap-4">
          <CompanyMark exp={exp} size={expanded ? 'lg' : 'md'} />
          <div className="min-w-0">
            <h3
              className={`font-display tracking-wide text-white leading-none ${
                expanded ? 'text-5xl sm:text-6xl' : 'text-4xl sm:text-5xl'
              }`}
            >
              {animateText ? <RevealWords text={exp.company} stagger={0.08} /> : exp.company}
              {exp.renamed && (
                <span className="ml-2 align-middle font-sans text-base sm:text-lg font-semibold tracking-normal text-neutral-400">
                  ({exp.renamed})
                </span>
              )}
            </h3>
            <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
              <span className="font-semibold text-neutral-200">{exp.role}</span>
              <span className="inline-flex items-center gap-1 text-neutral-500">
                <MapPin size={13} />
                {exp.location}
              </span>
            </p>
          </div>
        </div>

        <ul className={`mt-6 ${expanded ? 'space-y-4' : 'space-y-3'}`}>
          {exp.points.map((point, i) => (
            <li
              key={i}
              className={`flex items-start gap-3 text-neutral-300 leading-relaxed ${expanded ? 'text-base sm:text-lg' : 'text-[15px]'}`}
            >
              <span
                className={`${expanded ? 'mt-[11px]' : 'mt-[9px]'} w-1.5 h-1.5 rounded-full flex-shrink-0`}
                style={{ background: exp.accent }}
              />
              {animateText ? <RevealWords text={point} delay={0.25 + i * 0.25} stagger={0.012} /> : point}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap gap-2">
          {exp.tech.map((t) => (
            <span key={t} className="text-xs px-2.5 py-1 rounded-sm bg-white/5 text-neutral-400">
              {t}
            </span>
          ))}
        </div>

        {expanded && exp.website && (
          <a
            href={exp.website}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 px-4 py-2 rounded-md text-sm font-semibold text-white transition-opacity hover:opacity-80"
            style={{ background: exp.accent }}
          >
            Visit {exp.company.split(' · ')[0]}
            <ExternalLink size={14} />
          </a>
        )}
      </div>
    </article>
  )
}

function ExperienceModal({ index, onClose, onNavigate }) {
  const exp = EXPERIENCES[index]

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onNavigate(1)
      if (e.key === 'ArrowLeft') onNavigate(-1)
    }
    window.addEventListener('keydown', onKey)
    const { overflow } = document.body.style
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = overflow
    }
  }, [onClose, onNavigate])

  return createPortal(
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-black/80 backdrop-blur-md"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${exp.company} details`}
      style={{ perspective: 1600 }}
    >
      <motion.div
        key={index}
        initial={{ opacity: 0, scale: 0.88, rotateX: 10, y: 30 }}
        animate={{ opacity: 1, scale: 1, rotateX: 0, y: 0 }}
        exit={{ opacity: 0, scale: 0.92, y: 20 }}
        transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl max-h-full overflow-y-auto rounded-md shadow-2xl shadow-black"
      >
        <ExperienceCard exp={exp} expanded animateText />
        <button
          onClick={onClose}
          aria-label="Close"
          autoFocus
          className="absolute top-3 right-3 p-2 rounded-full bg-black/60 text-neutral-300 hover:text-white hover:bg-black transition-colors"
        >
          <X size={18} />
        </button>
      </motion.div>

      {/* Step through experiences without closing */}
      <button
        onClick={(e) => { e.stopPropagation(); onNavigate(-1) }}
        aria-label="Previous experience"
        className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
      >
        <ChevronLeft size={20} />
      </button>
      <button
        onClick={(e) => { e.stopPropagation(); onNavigate(1) }}
        aria-label="Next experience"
        className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
      >
        <ChevronRight size={20} />
      </button>
    </motion.div>,
    document.body
  )
}

// Cards swing in like a revolving door in the direction of travel.
const slideVariants = {
  enter: (dir) => ({ rotateY: dir > 0 ? 70 : -70, x: dir > 0 ? '35%' : '-35%', opacity: 0, scale: 0.85 }),
  center: { rotateY: 0, x: 0, opacity: 1, scale: 1, transition: { duration: 0.65, ease: [0.2, 0.8, 0.2, 1] } },
  exit: (dir) => ({
    rotateY: dir > 0 ? -70 : 70,
    x: dir > 0 ? '-35%' : '35%',
    opacity: 0,
    scale: 0.85,
    transition: { duration: 0.45, ease: [0.4, 0, 1, 1] },
  }),
}

function ControlButton({ onClick, label, children }) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      className="p-2.5 rounded-full border border-white/15 text-neutral-300 hover:text-white hover:border-white hover:bg-white/10 transition-colors"
    >
      {children}
    </button>
  )
}

export default function Experience() {
  const [[index, direction], setSlide] = useState([0, 1])
  const [hovered, setHovered] = useState(false)
  const [userPaused, setUserPaused] = useState(false)
  const [viewAll, setViewAll] = useState(false)
  const [openIndex, setOpenIndex] = useState(null)
  const reduceMotion = useReducedMotion()
  const sectionRef = useRef(null)
  const onScreen = useInView(sectionRef, { amount: 0.3 })

  const autoplay = !viewAll && !reduceMotion
  const paused = hovered || userPaused || !onScreen || openIndex !== null

  const go = useCallback((step) => setSlide(([i]) => [(i + step + COUNT) % COUNT, step]), [])
  const goTo = (target) => setSlide(([i]) => [target, target >= i ? 1 : -1])

  const closeModal = useCallback(() => setOpenIndex(null), [])
  const stepModal = useCallback((step) => setOpenIndex((i) => (i + step + COUNT) % COUNT), [])

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowRight') go(1)
    if (e.key === 'ArrowLeft') go(-1)
    if (e.key === 'Enter') setOpenIndex(index)
  }

  return (
    <section id="experience" ref={sectionRef} className="relative py-24 px-6 bg-black">
      <div className="max-w-6xl mx-auto">
        <SectionHeading eyebrow="Where I've worked" title="Experience">
          <div className="flex items-center gap-2">
            {!viewAll && (
              <>
                <span className="mr-2 text-sm font-semibold tabular-nums text-neutral-400">
                  <span className="text-white">{String(index + 1).padStart(2, '0')}</span> / {String(COUNT).padStart(2, '0')}
                </span>
                <ControlButton onClick={() => go(-1)} label="Previous experience">
                  <ChevronLeft size={18} />
                </ControlButton>
                {autoplay && (
                  <ControlButton
                    onClick={() => setUserPaused((p) => !p)}
                    label={userPaused ? 'Resume auto-rotate' : 'Pause auto-rotate'}
                  >
                    {userPaused ? <Play size={16} /> : <Pause size={16} />}
                  </ControlButton>
                )}
                <ControlButton onClick={() => go(1)} label="Next experience">
                  <ChevronRight size={18} />
                </ControlButton>
              </>
            )}
            <button
              onClick={() => setViewAll((v) => !v)}
              className="ml-2 inline-flex items-center gap-2 px-4 py-2 rounded bg-white/10 text-sm font-semibold text-white hover:bg-white/20 transition-colors"
            >
              {viewAll ? <GalleryHorizontal size={16} /> : <LayoutGrid size={16} />}
              {viewAll ? 'Carousel' : 'View all'}
            </button>
          </div>
        </SectionHeading>

        <AnimatePresence mode="wait" initial={false}>
          {viewAll ? (
            <motion.div
              key="all"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.35 }}
              className="grid lg:grid-cols-2 gap-5"
            >
              {EXPERIENCES.map((exp, i) => (
                <motion.div
                  key={exp.company}
                  role="button"
                  tabIndex={0}
                  aria-label={`Expand ${exp.company}`}
                  onClick={() => setOpenIndex(i)}
                  onKeyDown={(e) => e.key === 'Enter' && setOpenIndex(i)}
                  whileHover={{ y: -4 }}
                  className="cursor-pointer rounded-md outline-none focus-visible:ring-2 focus-visible:ring-brand-text/60"
                >
                  <ExperienceCard exp={exp} />
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="carousel"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              role="region"
              aria-roledescription="carousel"
              aria-label="Work experience"
              tabIndex={0}
              onKeyDown={handleKeyDown}
              onMouseEnter={() => setHovered(true)}
              onMouseLeave={() => setHovered(false)}
              className="outline-none focus-visible:ring-2 focus-visible:ring-brand-text/60 rounded-md"
            >
              {/* Cards share one grid cell so outgoing and incoming overlap; invisible
                  copies of every card keep the height fixed to the tallest one. */}
              <div className="grid" style={{ perspective: 1600 }}>
                {EXPERIENCES.map((exp) => (
                  <div key={exp.company} className="col-start-1 row-start-1 invisible" aria-hidden="true">
                    <ExperienceCard exp={exp} />
                  </div>
                ))}
                <AnimatePresence custom={direction} initial={false}>
                  <motion.div
                    key={index}
                    custom={direction}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    drag="x"
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.25}
                    onDragEnd={(_, info) => {
                      if (info.offset.x < -80) go(1)
                      else if (info.offset.x > 80) go(-1)
                    }}
                    // onTap only fires when the pointer didn't drag, so swipes don't open the modal
                    onTap={() => setOpenIndex(index)}
                    className="col-start-1 row-start-1 cursor-pointer"
                    aria-live={paused || !autoplay ? 'polite' : 'off'}
                  >
                    <ExperienceCard exp={EXPERIENCES[index]} animateText />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Company selector — doubles as the autoplay progress indicator */}
              <div className="mt-6 grid grid-cols-2 sm:grid-cols-5 gap-3">
                {EXPERIENCES.map((exp, i) => {
                  const active = i === index
                  return (
                    <button
                      key={exp.company}
                      onClick={() => goTo(i)}
                      aria-label={`Show ${exp.company}`}
                      aria-current={active}
                      className={`group text-left transition-opacity ${active ? 'opacity-100' : 'opacity-50 hover:opacity-90'}`}
                    >
                      <div className="h-1 rounded-full bg-white/15 overflow-hidden mb-2">
                        {active && autoplay ? (
                          <div
                            key={index}
                            className="h-full origin-left"
                            style={{
                              background: exp.accent,
                              animation: `progress ${AUTOPLAY_MS}ms linear forwards`,
                              animationPlayState: paused ? 'paused' : 'running',
                            }}
                            onAnimationEnd={() => go(1)}
                          />
                        ) : (
                          active && <div className="h-full" style={{ background: exp.accent }} />
                        )}
                      </div>
                      <p className="text-sm font-semibold text-white truncate">
                        {exp.company}
                        {exp.renamed && <span className="font-normal text-neutral-500"> ({exp.renamed})</span>}
                      </p>
                      <p className="text-xs text-neutral-500">{exp.period.split(' – ')[0]}</p>
                    </button>
                  )
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <p className="mt-4 text-xs text-neutral-600">Click a card for a closer look.</p>
      </div>

      <AnimatePresence>
        {openIndex !== null && (
          <ExperienceModal index={openIndex} onClose={closeModal} onNavigate={stepModal} />
        )}
      </AnimatePresence>
    </section>
  )
}
