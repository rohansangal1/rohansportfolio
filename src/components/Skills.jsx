import { motion } from 'framer-motion'
import SectionHeading from './ui/SectionHeading'

const SKILL_CATEGORIES = [
  {
    label: 'Programming Languages',
    color: '#4f7bff',
    skills: ['Python', 'Java', 'JavaScript', 'TypeScript', 'C'],
  },
  {
    label: 'ML / AI',
    color: '#a855f7',
    skills: ['TensorFlow', 'Keras', 'Scikit-learn', 'OpenCV', 'PyTorch', 'LLM integration (Claude / OpenAI / Gemini)'],
  },
  {
    label: 'Frameworks',
    color: '#f59e0b',
    skills: ['Django', 'FastAPI', 'React', 'Node.js', 'Celery', 'Tailwind CSS'],
  },
  {
    label: 'Infrastructure & Data',
    color: '#22c55e',
    skills: ['PostgreSQL', 'Redis', 'REST / OpenAPI', 'Docker', 'GitHub Actions (CI/CD)', 'AWS (S3 / SES)', 'Playwright', 'Vitest', 'pytest'],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 px-6 bg-black">
      <div className="max-w-6xl mx-auto">
        <SectionHeading eyebrow="What I use" title="Skills" />

        <div className="grid md:grid-cols-2 gap-5">
          {SKILL_CATEGORIES.map(({ label, color, skills }) => (
            <div key={label} className="rounded-md bg-surface border border-white/5 p-6">
              <div className="flex items-center gap-3 mb-5">
                <span className="w-1 h-5 rounded-full" style={{ background: color }} />
                <h3 className="font-display text-2xl tracking-wide text-white">{label}</h3>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {skills.map((skill) => (
                  <motion.span
                    key={skill}
                    whileHover={{ y: -3, rotateX: 12, boxShadow: `0 8px 24px ${color}40`, borderColor: color }}
                    transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                    className="inline-flex items-center px-3.5 py-1.5 rounded-sm text-sm font-medium text-neutral-200 bg-white/[0.04] border border-white/10 cursor-default"
                    style={{ transformPerspective: 400 }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
