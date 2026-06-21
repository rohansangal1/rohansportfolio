import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { SectionHeading } from './About'

const EXPERIENCES = [
  {
    company: 'DeepInsights AI · Zeplyn AI',
    role: 'Software Engineer Intern',
    period: 'Jun 2026 –',
    type: 'AI · Full-Stack',
    dotColor: '#818cf8',
    typeBg: 'rgba(129,140,248,0.08)',
    typeBorder: 'rgba(129,140,248,0.2)',
    typeText: '#a5b4fc',
    tech: ['React', 'TypeScript', 'Python', 'Playwright', 'Docker'],
    points: [
      'Building an automated visual-regression pipeline: establishing a screenshot-capture convention across Playwright test runs and writing a Python script that diffs current vs. prior run screenshots and emits a report to stdout.',
      'Replacing a previously manual review process by feeding diff reports into the system knowledge base, streamlining how product updates and new features are surfaced for sales, marketing, and demos.',
      'Contributing across the stack — translating mockups into responsive React/TypeScript components and exploring Python/Django server-side logic, code reviews, and deployment workflows.',
      'Working through Jira tickets to plan, track, and deliver tasks across sprints.',
    ],
  },
  {
    company: 'Runnon',
    role: 'Web Development Intern',
    period: 'Jun 2025 – Sep 2025',
    type: 'Startup · Web Dev',
    dotColor: '#22d3ee',
    typeBg: 'rgba(34,211,238,0.08)',
    typeBorder: 'rgba(34,211,238,0.2)',
    typeText: '#67e8f9',
    tech: ['React.js', 'Tailwind CSS', 'Node.js'],
    points: [
      'Collaborated directly with startup founders to build the company website from the ground up, shaping core user-facing functionality from day one.',
      'Implemented responsive interface elements and cross-device usability improvements for both desktop and mobile experiences.',
      'Delivered production-ready features using a modern web stack across the full front-to-back development cycle.',
    ],
  },
  {
    company: 'Gardian AI · Sciframe IO',
    role: 'Software Engineer Intern',
    period: 'Jul 2024 – Sep 2024',
    type: 'AI · Civic Tech',
    dotColor: '#a78bfa',
    typeBg: 'rgba(167,139,250,0.08)',
    typeBorder: 'rgba(167,139,250,0.2)',
    typeText: '#c4b5fd',
    tech: ['Python', 'GeoPandas', 'Shapely', 'Scikit-learn'],
    points: [
      'Processed and analyzed large-scale crime, census, and geospatial datasets using GeoPandas and Shapely for spatial intelligence workflows.',
      'Built a Python ML pipeline to model and predict crime flow patterns across Philadelphia GEOIDs using regression-based approaches.',
      'Performed correlation and feature relationship analysis using statistical graphing and visualization techniques to surface actionable insights.',
    ],
  },
  {
    company: 'Voxomos Systems',
    role: 'Software Engineer Intern',
    period: 'Jun 2023 – Sep 2023',
    type: 'Computer Vision',
    dotColor: '#34d399',
    typeBg: 'rgba(52,211,153,0.08)',
    typeBorder: 'rgba(52,211,153,0.2)',
    typeText: '#6ee7b7',
    tech: ['Python', 'OpenCV', 'Google Cloud Vision', 'Transformers'],
    points: [
      'Designed and implemented a computer vision OCR pipeline to extract structured text and tabular data from raw images at scale.',
      'Integrated Google Cloud Vision API alongside transformer-based OCR models to achieve high-accuracy text recognition.',
      'Developed automated table-to-CSV conversion algorithms that significantly reduced manual data entry time per dataset.',
    ],
  },
  {
    company: 'Inspirit AI',
    role: 'Student Researcher & AI Ambassador',
    period: 'Jun 2022 – May 2023',
    type: 'Research · ML',
    dotColor: '#f87171',
    typeBg: 'rgba(248,113,113,0.08)',
    typeBorder: 'rgba(248,113,113,0.2)',
    typeText: '#fca5a5',
    tech: ['TensorFlow', 'Keras', 'Neural Networks', 'Medical Imaging'],
    points: [
      'Explored core ML fundamentals — Linear Regression, Logistic Regression, KNN, Neural Networks, and language models — through structured research.',
      'Co-developed a skin cancer detection classifier using neural networks trained on curated medical image datasets.',
      'Independently built and trained an MRI brain tumor classifier achieving 98.2% accuracy, and authored a research paper documenting the full experimental design and results.',
    ],
  },
]

function ExperienceCard({ exp, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -20 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay: Math.min(index * 0.05, 0.2) }}
      className="group p-6 rounded-xl border border-white/[0.07] bg-white/[0.02] hover:bg-white/[0.045] hover:border-white/[0.12] transition-all duration-300 hover:-translate-y-0.5"
    >
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
        <div>
          <div className="mb-1.5">
            <span
              className="text-xs font-mono font-medium px-2.5 py-1 rounded-full border"
              style={{
                background: exp.typeBg,
                borderColor: exp.typeBorder,
                color: exp.typeText,
              }}
            >
              {exp.type}
            </span>
          </div>
          <h3 className="text-lg font-bold text-slate-100 leading-tight">{exp.company}</h3>
          <p className="text-slate-400 text-sm mt-0.5">{exp.role}</p>
        </div>
        <span className="font-mono text-xs text-slate-500 whitespace-nowrap pt-1.5">
          {exp.period}
        </span>
      </div>

      {/* Points */}
      <ul className="space-y-2.5 mb-5">
        {exp.points.map((point, i) => (
          <li key={i} className="flex items-start gap-3 text-sm text-slate-400 leading-relaxed">
            <span
              className="mt-[7px] w-1 h-1 rounded-full flex-shrink-0"
              style={{ background: exp.dotColor }}
            />
            {point}
          </li>
        ))}
      </ul>

      {/* Tech tags */}
      <div className="flex flex-wrap gap-2">
        {exp.tech.map((t) => (
          <span
            key={t}
            className="text-xs px-2.5 py-1 rounded-md border border-white/[0.07] bg-white/[0.04] text-slate-500 font-mono"
          >
            {t}
          </span>
        ))}
      </div>
    </motion.div>
  )
}

export default function Experience() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="experience" className="relative py-28 px-6 bg-white/[0.012]">
      <div className="max-w-4xl mx-auto" ref={ref}>
        <SectionHeading index="02" title="Experience" inView={inView} />

        <div className="relative">
          {/* Timeline vertical line */}
          <div
            className="absolute left-4 top-3 bottom-3 w-px"
            style={{
              background: 'linear-gradient(to bottom, rgba(34,211,238,0.3), rgba(167,139,250,0.15), rgba(34,211,238,0.05))',
            }}
          />

          <div className="space-y-6">
            {EXPERIENCES.map((exp, i) => (
              <div key={exp.company} className="flex gap-8 relative">
                {/* Dot */}
                <div className="flex-shrink-0 flex flex-col items-center" style={{ width: '9px', marginTop: '30px' }}>
                  <div
                    className="w-[9px] h-[9px] rounded-full ring-4 ring-[#080c14] flex-shrink-0 relative z-10"
                    style={{ background: exp.dotColor }}
                  />
                </div>

                {/* Card */}
                <div className="flex-1 min-w-0">
                  <ExperienceCard exp={exp} index={i} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
