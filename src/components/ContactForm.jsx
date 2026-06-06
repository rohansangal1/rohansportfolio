import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react'

const INITIAL = { name: '', email: '', company: '', message: '', website: '' }

export default function ContactForm() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const [form, setForm] = useState(INITIAL)
  const [status, setStatus] = useState('idle') // idle | submitting | success | error
  const [error, setError] = useState('')

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (status === 'submitting') return
    setStatus('submitting')
    setError('')

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json().catch(() => ({}))

      if (!res.ok) {
        throw new Error(data.error || 'Something went wrong. Please try again.')
      }
      setStatus('success')
      setForm(INITIAL)
    } catch (err) {
      setStatus('error')
      setError(err.message || 'Something went wrong. Please try again.')
    }
  }

  const inputClass =
    'w-full rounded-lg bg-white/[0.03] border border-white/[0.08] px-4 py-3 text-sm text-slate-200 ' +
    'placeholder:text-slate-600 outline-none transition-colors duration-200 ' +
    'focus:border-cyan-400/40 focus:bg-white/[0.05]'

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="mt-12 p-6 sm:p-8 rounded-2xl border border-white/[0.07] bg-white/[0.02]"
    >
      <h3 className="text-lg font-bold text-slate-100">Or send a message directly</h3>
      <p className="text-sm text-slate-500 mt-1 mb-6">
        Fill this out and it lands straight in my inbox — you'll get a confirmation reply too.
      </p>

      {status === 'success' ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex items-start gap-3 p-5 rounded-xl border border-emerald-400/20 bg-emerald-400/[0.06]"
        >
          <CheckCircle2 size={20} className="text-emerald-400 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-emerald-300">Message sent!</p>
            <p className="text-sm text-slate-400 mt-0.5">
              Thanks for reaching out — check your inbox for a confirmation, and I'll be in touch soon.
            </p>
            <button
              onClick={() => setStatus('idle')}
              className="mt-3 text-xs font-mono text-slate-400 hover:text-slate-200 underline underline-offset-2"
            >
              Send another message
            </button>
          </div>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          {/* Honeypot — hidden from humans, bots tend to fill it */}
          <div className="absolute left-[-9999px]" aria-hidden="true">
            <label>
              Website
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={form.website}
                onChange={handleChange}
              />
            </label>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="cf-name" className="block text-xs font-mono text-slate-500 mb-1.5">
                Name <span className="text-cyan-400">*</span>
              </label>
              <input
                id="cf-name"
                name="name"
                type="text"
                required
                maxLength={120}
                value={form.name}
                onChange={handleChange}
                placeholder="Jane Recruiter"
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="cf-company" className="block text-xs font-mono text-slate-500 mb-1.5">
                Company
              </label>
              <input
                id="cf-company"
                name="company"
                type="text"
                maxLength={160}
                value={form.company}
                onChange={handleChange}
                placeholder="Acme Inc."
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label htmlFor="cf-email" className="block text-xs font-mono text-slate-500 mb-1.5">
              Email <span className="text-cyan-400">*</span>
            </label>
            <input
              id="cf-email"
              name="email"
              type="email"
              required
              value={form.email}
              onChange={handleChange}
              placeholder="jane@company.com"
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="cf-message" className="block text-xs font-mono text-slate-500 mb-1.5">
              Message <span className="text-cyan-400">*</span>
            </label>
            <textarea
              id="cf-message"
              name="message"
              required
              rows={5}
              maxLength={5000}
              value={form.message}
              onChange={handleChange}
              placeholder="Hi Rohan, we have an opportunity that might be a great fit…"
              className={`${inputClass} resize-y min-h-[120px]`}
            />
          </div>

          {status === 'error' && (
            <div className="flex items-center gap-2 text-sm text-red-400">
              <AlertCircle size={16} className="flex-shrink-0" />
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={status === 'submitting'}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold
              bg-cyan-400/10 border border-cyan-400/25 text-cyan-300
              transition-all duration-200 hover:bg-cyan-400/15 hover:-translate-y-0.5
              disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0"
          >
            {status === 'submitting' ? (
              <>
                <Loader2 size={16} className="animate-spin" /> Sending…
              </>
            ) : (
              <>
                <Send size={16} /> Send message
              </>
            )}
          </button>
        </form>
      )}
    </motion.div>
  )
}
