import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, FileText, ArrowDown } from 'lucide-react'

// CUSTOMIZE: Update these links as needed
const LINKS = [
  {
    label: 'GitHub',
    href: 'https://github.com/rohansangal1',
    icon: Github,
    variant: 'ghost',
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/rohan-sangal-3a86b1242',
    icon: Linkedin,
    variant: 'ghost',
  },
  {
    label: 'Email',
    href: 'mailto:rohan.ss.sangal@gmail.com',
    icon: Mail,
    variant: 'ghost',
  },
  {
    label: 'Resume',
    href: '/resume.pdf',
    icon: FileText,
    variant: 'primary',
    download: true,
  },
]

const ROLES = ['Software Engineer', 'ML Engineer', 'Full-Stack Developer']

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] },
  },
}

function TypewriterRole() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = ROLES[roleIndex]
    let timeout

    if (!deleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 60)
    } else if (!deleting && displayed.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 2200)
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length - 1)), 35)
    } else if (deleting && displayed.length === 0) {
      setDeleting(false)
      setRoleIndex((i) => (i + 1) % ROLES.length)
    }

    return () => clearTimeout(timeout)
  }, [displayed, deleting, roleIndex])

  return (
    <span className="font-mono text-cyan-400">
      {displayed}
      <span className="animate-blink">|</span>
    </span>
  )
}

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden"
    >
      {/* Background: dot grid */}
      <div className="absolute inset-0 bg-dot-grid pointer-events-none" />

      {/* Background: glowing orbs */}
      <motion.div
        className="absolute pointer-events-none"
        animate={{ x: [0, 30, 0], y: [0, -25, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          top: '15%',
          left: '10%',
          width: '520px',
          height: '520px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(34,211,238,0.08) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />
      <motion.div
        className="absolute pointer-events-none"
        animate={{ x: [0, -25, 0], y: [0, 30, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          bottom: '15%',
          right: '8%',
          width: '420px',
          height: '420px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(167,139,250,0.09) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />

      {/* Main content */}
      <motion.div
        className="relative z-10 max-w-4xl w-full text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Status badge */}
        <motion.div variants={itemVariants} className="mb-8">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-cyan-400/20 bg-cyan-400/[0.06] text-cyan-400 text-sm font-mono">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            CS @ University of Maryland · ML Specialization
          </span>
        </motion.div>

        {/* Name */}
        <motion.div variants={itemVariants} className="mb-5">
          <h1 className="text-[clamp(3.2rem,10vw,7rem)] font-black tracking-tight leading-[0.9] select-none">
            <span className="gradient-text">Rohan</span>
            <br />
            <span className="text-slate-100">Sangal</span>
          </h1>
        </motion.div>

        {/* Typewriter role */}
        <motion.div variants={itemVariants} className="mb-6 h-8 flex items-center justify-center">
          <p className="text-lg sm:text-xl text-slate-400 font-medium">
            <TypewriterRole />
          </p>
        </motion.div>

        {/* Subheadline */}
        <motion.p
          variants={itemVariants}
          className="text-slate-400 text-base sm:text-lg max-w-xl mx-auto leading-relaxed mb-10 text-balance"
        >
          I build software at the intersection of full-stack engineering and machine learning.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-wrap items-center justify-center gap-3"
        >
          {LINKS.map(({ label, href, icon: Icon, variant, download }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('mailto:') || download ? undefined : '_blank'}
              rel="noopener noreferrer"
              download={download ? 'Rohan_Sangal_Resume.pdf' : undefined}
              className={`group inline-flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium text-sm transition-all duration-200 ${
                variant === 'primary'
                  ? 'bg-cyan-400 text-slate-900 hover:bg-cyan-300 shadow-lg shadow-cyan-400/20 hover:shadow-cyan-400/35 hover:-translate-y-0.5'
                  : 'border border-white/10 bg-white/[0.04] text-slate-300 hover:border-cyan-400/35 hover:text-cyan-400 hover:bg-cyan-400/[0.06] hover:-translate-y-0.5'
              }`}
            >
              <Icon
                size={16}
                className="transition-transform duration-200 group-hover:-translate-y-0.5"
              />
              {label}
            </a>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-600"
      >
        <span className="text-xs font-mono tracking-widest uppercase">scroll</span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
        >
          <ArrowDown size={13} />
        </motion.div>
      </motion.div>
    </section>
  )
}
