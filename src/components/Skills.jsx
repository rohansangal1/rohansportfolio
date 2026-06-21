import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { SectionHeading } from './About'

const SKILL_CATEGORIES = [
  {
    label: 'Programming Languages',
    colorHex: '#22d3ee',
    colorBg: 'rgba(34,211,238,0.07)',
    colorBorder: 'rgba(34,211,238,0.2)',
    colorText: '#67e8f9',
    skills: ['Python', 'JavaScript', 'TypeScript', 'Java', 'HTML', 'CSS'],
  },
  {
    label: 'ML / AI',
    colorHex: '#a78bfa',
    colorBg: 'rgba(167,139,250,0.07)',
    colorBorder: 'rgba(167,139,250,0.2)',
    colorText: '#c4b5fd',
    skills: ['TensorFlow', 'Keras', 'Scikit-learn', 'OpenCV'],
  },
  {
    label: 'Tools & Frameworks',
    colorHex: '#34d399',
    colorBg: 'rgba(52,211,153,0.07)',
    colorBorder: 'rgba(52,211,153,0.2)',
    colorText: '#6ee7b7',
    skills: ['React.js', 'Node.js', 'Django', 'Docker', 'Playwright', 'Git & GitHub', 'Tailwind CSS', 'GeoPandas', 'Shapely', 'Google Cloud Vision'],
  },
]

function SkillChip({ name, colorHex, colorBg, colorBorder, colorText, index, inView }) {
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.85, y: 10 }}
      animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
      transition={{ duration: 0.35, delay: 0.05 * index }}
      whileHover={{ y: -3, boxShadow: `0 6px 24px ${colorHex}33`, borderColor: colorHex }}
      className="inline-flex items-center px-4 py-2 rounded-lg text-sm font-medium font-mono cursor-default"
      style={{
        background: colorBg,
        border: `1px solid ${colorBorder}`,
        color: colorText,
      }}
    >
      {name}
    </motion.span>
  )
}

export default function Skills() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="skills" className="relative py-28 px-6">
      {/* Subtle mid-page orb */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
        style={{
          width: '600px',
          height: '300px',
          borderRadius: '50%',
          background: 'radial-gradient(ellipse, rgba(167,139,250,0.04) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />

      <div className="max-w-5xl mx-auto relative" ref={ref}>
        <SectionHeading index="04" title="Skills" inView={inView} />

        <div className="space-y-10">
          {SKILL_CATEGORIES.map(({ label, colorHex, colorBg, colorBorder, colorText, skills }, catIdx) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: catIdx * 0.1 }}
            >
              <div className="flex items-center gap-3 mb-5">
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ background: colorHex }}
                />
                <h3
                  className="text-xs font-mono font-semibold tracking-widest uppercase"
                  style={{ color: colorHex }}
                >
                  {label}
                </h3>
              </div>

              <div className="flex flex-wrap gap-3">
                {skills.map((skill, i) => (
                  <SkillChip
                    key={skill}
                    name={skill}
                    colorHex={colorHex}
                    colorBg={colorBg}
                    colorBorder={colorBorder}
                    colorText={colorText}
                    index={i + catIdx * 4}
                    inView={inView}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Note about additional tools */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-12 text-sm text-slate-600 font-mono"
        >
          * Tools &amp; Frameworks derived from hands-on internship experience
        </motion.p>
      </div>
    </section>
  )
}
