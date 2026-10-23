import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// Letters flip up into place one after another (used for the hero name).
export function FlipLetters({ text, className = '', delay = 0, stagger = 0.06 }) {
  return (
    <span className={`inline-block preserve-3d ${className}`} style={{ perspective: 800 }} aria-label={text}>
      {text.split('').map((char, i) => (
        <motion.span
          key={i}
          aria-hidden="true"
          className="inline-block origin-bottom"
          initial={{ rotateX: -95, opacity: 0, y: 20 }}
          animate={{ rotateX: 0, opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: delay + i * stagger, ease: [0.2, 0.8, 0.2, 1] }}
        >
          {char === ' ' ? ' ' : char}
        </motion.span>
      ))}
    </span>
  )
}

// Words fade/blur in one at a time. Re-runs whenever the component remounts,
// so it doubles as the transition when carousel content changes.
export function RevealWords({ text, className = '', delay = 0, stagger = 0.025 }) {
  return (
    <span className={className}>
      {text.split(' ').map((word, i) => (
        <motion.span
          key={i}
          className="inline-block whitespace-pre"
          initial={{ opacity: 0, y: 8, filter: 'blur(6px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.35, delay: delay + i * stagger }}
        >
          {word}{' '}
        </motion.span>
      ))}
    </span>
  )
}

// Cycles through a list of words with a 3D flip, like a departure board.
export function RotatingWord({ words, interval = 2400, className = '' }) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % words.length), interval)
    return () => clearInterval(id)
  }, [words.length, interval])

  return (
    <span className="relative inline-grid align-bottom" style={{ perspective: 600 }}>
      {/* Invisible longest word reserves the width so surrounding text doesn't jump */}
      <span className="invisible col-start-1 row-start-1" aria-hidden="true">
        {words.reduce((a, b) => (b.length > a.length ? b : a), '')}
      </span>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={words[index]}
          className={`col-start-1 row-start-1 inline-block origin-center ${className}`}
          initial={{ rotateX: 90, opacity: 0, y: '40%' }}
          animate={{ rotateX: 0, opacity: 1, y: 0 }}
          exit={{ rotateX: -90, opacity: 0, y: '-40%' }}
          transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

// Each letter bounces on hover — a small interactive word transition for headings.
export function WaveText({ text, className = '' }) {
  return (
    <motion.span className={`inline-block ${className}`} initial="rest" whileHover="hover" aria-label={text}>
      {text.split('').map((char, i) => (
        <motion.span
          key={i}
          aria-hidden="true"
          className="inline-block"
          variants={{
            rest: { y: 0, color: 'inherit' },
            hover: { y: [0, -10, 0], color: ['#fff', '#7b9cff', '#fff'] },
          }}
          transition={{ duration: 0.45, delay: i * 0.035 }}
        >
          {char === ' ' ? ' ' : char}
        </motion.span>
      ))}
    </motion.span>
  )
}
