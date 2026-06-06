import { Resend } from 'resend'

// Vercel serverless function: POST /api/contact
// Receives a recruiter's form submission, emails Rohan, and sends the
// recruiter an automated confirmation reply.
//
// Required environment variables (set in the Vercel dashboard):
//   RESEND_API_KEY     - your Resend API key
//   CONTACT_FROM_EMAIL - a verified-domain sender, e.g. "Rohan Sangal <contact@yourdomain.com>"
//                        (for testing without a domain you may use "onboarding@resend.dev",
//                         but Resend will only deliver to your own account email in that mode)
// Optional:
//   CONTACT_TO_EMAIL   - where submissions are sent (defaults to rohan.ss.sangal@gmail.com)

const TO_EMAIL = process.env.CONTACT_TO_EMAIL || 'rohan.ss.sangal@gmail.com'
const FROM_EMAIL = process.env.CONTACT_FROM_EMAIL || 'onboarding@resend.dev'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'Method not allowed' })
  }

  if (!process.env.RESEND_API_KEY) {
    console.error('RESEND_API_KEY is not configured')
    return res.status(500).json({ error: 'Email service is not configured.' })
  }

  // Vercel parses JSON bodies automatically, but guard for string bodies too.
  let body = req.body
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body)
    } catch {
      return res.status(400).json({ error: 'Invalid request body.' })
    }
  }
  body = body || {}

  const name = (body.name || '').trim()
  const email = (body.email || '').trim()
  const company = (body.company || '').trim()
  const message = (body.message || '').trim()
  const honeypot = (body.website || '').trim() // bots fill hidden fields

  // Silently accept honeypot hits so bots don't learn anything.
  if (honeypot) {
    return res.status(200).json({ ok: true })
  }

  // Validation
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Name, email, and message are required.' })
  }
  if (!EMAIL_RE.test(email)) {
    return res.status(400).json({ error: 'Please enter a valid email address.' })
  }
  if (name.length > 120 || company.length > 160 || message.length > 5000) {
    return res.status(400).json({ error: 'One or more fields are too long.' })
  }

  const resend = new Resend(process.env.RESEND_API_KEY)
  const safeMessageHtml = escapeHtml(message).replace(/\n/g, '<br>')

  try {
    // 1) Notify Rohan with the submission (reply-to set to the recruiter).
    const notify = await resend.emails.send({
      from: FROM_EMAIL,
      to: TO_EMAIL,
      replyTo: email,
      subject: `Portfolio contact — ${name}${company ? ` (${company})` : ''}`,
      html: `
        <div style="font-family:Inter,Arial,sans-serif;font-size:15px;color:#0f172a;line-height:1.6">
          <h2 style="margin:0 0 12px">New message from your portfolio</h2>
          <p style="margin:0 0 4px"><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p style="margin:0 0 4px"><strong>Email:</strong> ${escapeHtml(email)}</p>
          ${company ? `<p style="margin:0 0 4px"><strong>Company:</strong> ${escapeHtml(company)}</p>` : ''}
          <p style="margin:12px 0 4px"><strong>Message:</strong></p>
          <div style="padding:12px 14px;background:#f1f5f9;border-radius:8px">${safeMessageHtml}</div>
        </div>
      `,
    })

    if (notify.error) {
      console.error('Resend notify error:', notify.error)
      return res.status(502).json({ error: 'Could not send your message. Please try again.' })
    }

    // 2) Auto-reply confirmation to the recruiter (best-effort; non-fatal).
    // Disabled by default — requires a verified Resend domain to actually deliver
    // to arbitrary recipients. Enable by setting SEND_CONFIRMATION=true.
    if (process.env.SEND_CONFIRMATION === 'true') try {
      await resend.emails.send({
        from: FROM_EMAIL,
        to: email,
        replyTo: TO_EMAIL,
        subject: 'Thanks for reaching out — Rohan Sangal',
        html: `
          <div style="font-family:Inter,Arial,sans-serif;font-size:15px;color:#0f172a;line-height:1.6">
            <p>Hi ${escapeHtml(name.split(' ')[0] || name)},</p>
            <p>Thanks for reaching out through my portfolio — your message came through and
            I'll get back to you as soon as I can.</p>
            <p>Best,<br>Rohan Sangal</p>
            <hr style="border:none;border-top:1px solid #e2e8f0;margin:16px 0">
            <p style="font-size:13px;color:#64748b">This is an automated confirmation. You can simply
            reply to this email to reach me directly.</p>
          </div>
        `,
      })
    } catch (replyErr) {
      console.error('Auto-reply failed (non-fatal):', replyErr)
    }

    return res.status(200).json({ ok: true })
  } catch (err) {
    console.error('Contact handler error:', err)
    return res.status(500).json({ error: 'Something went wrong. Please try again later.' })
  }
}
