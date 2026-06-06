import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Mail, Github, Linkedin, FileText, Phone } from 'lucide-react'
import { SectionHeading } from './About'
import ContactForm from './ContactForm'

// CUSTOMIZE: Update these links as needed
const CONTACT_LINKS = [
  {
    label: 'Send an Email',
    sublabel: 'rohan.ss.sangal@gmail.com',
    href: 'mailto:rohan.ss.sangal@gmail.com',
    icon: Mail,
    accent: '#22d3ee',
    accentBg: 'rgba(34,211,238,0.08)',
    accentBorder: 'rgba(34,211,238,0.2)',
    accentText: '#67e8f9',
    primary: true,
  },
  {
    label: 'LinkedIn',
    sublabel: 'in/rohan-sangal-3a86b1242',
    href: 'https://www.linkedin.com/in/rohan-sangal-3a86b1242',
    icon: Linkedin,
    accent: '#a78bfa',
    accentBg: 'rgba(167,139,250,0.07)',
    accentBorder: 'rgba(167,139,250,0.18)',
    accentText: '#c4b5fd',
    primary: false,
  },
  {
    label: 'GitHub',
    sublabel: 'github.com/rohansangal1',
    href: 'https://github.com/rohansangal1',
    icon: Github,
    accent: '#94a3b8',
    accentBg: 'rgba(148,163,184,0.06)',
    accentBorder: 'rgba(148,163,184,0.15)',
    accentText: '#cbd5e1',
    primary: false,
  },
  {
    label: 'Download Resume',
    sublabel: 'PDF · Latest version',
    href: '/resume.pdf',
    icon: FileText,
    accent: '#34d399',
    accentBg: 'rgba(52,211,153,0.07)',
    accentBorder: 'rgba(52,211,153,0.18)',
    accentText: '#6ee7b7',
    primary: false,
    download: true,
  },
]

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="contact" className="relative py-28 px-6">
      {/* Background orb */}
      <div
        className="absolute left-1/2 bottom-0 -translate-x-1/2 pointer-events-none"
        style={{
          width: '700px',
          height: '300px',
          background: 'radial-gradient(ellipse, rgba(34,211,238,0.04) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />

      <div className="max-w-5xl mx-auto relative" ref={ref}>
        <SectionHeading index="06" title="Contact" inView={inView} />

        <div className="max-w-2xl">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-slate-400 text-lg leading-relaxed mb-10"
          >
            Whether you're a recruiter, a founder, or someone building something interesting —
            I'd like to hear from you. My inbox is open.
          </motion.p>

          <div className="grid sm:grid-cols-2 gap-4">
            {CONTACT_LINKS.map(({ label, sublabel, href, icon: Icon, accentBg, accentBorder, accentText, download }, i) => (
              <motion.a
                key={label}
                href={href}
                target={href.startsWith('mailto:') || download ? undefined : '_blank'}
                rel="noopener noreferrer"
                download={download ? 'Rohan_Sangal_Resume.pdf' : undefined}
                initial={{ opacity: 0, y: 24 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.45, delay: 0.15 + i * 0.07 }}
                className="group flex items-center gap-4 p-5 rounded-xl border transition-all duration-250 hover:-translate-y-1"
                style={{
                  background: accentBg,
                  borderColor: accentBorder,
                }}
              >
                <div
                  className="p-2.5 rounded-lg flex-shrink-0 transition-all duration-200 group-hover:scale-110"
                  style={{ background: `${accentBg}`, border: `1px solid ${accentBorder}` }}
                >
                  <Icon size={18} style={{ color: accentText }} />
                </div>
                <div className="min-w-0">
                  <p className="font-semibold text-sm text-slate-200">{label}</p>
                  <p className="text-xs font-mono text-slate-500 truncate mt-0.5">{sublabel}</p>
                </div>
                <div className="ml-auto pl-2 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ color: accentText }}>
                    <path d="M2 7h10M7 2l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </motion.a>
            ))}
          </div>

          {/* Phone (optional — visible as secondary info) */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.55 }}
            className="mt-8 flex items-center gap-2 text-sm text-slate-600 font-mono"
          >
            <Phone size={13} />
            (908) 392-0725
          </motion.p>

          <ContactForm />
        </div>
      </div>
    </section>
  )
}
