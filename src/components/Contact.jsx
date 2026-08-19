import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiGithub, FiLinkedin, FiMapPin, FiPhone, FiSend } from 'react-icons/fi'
import { personal } from '../data/portfolioData.js'

const initialForm = { name: '', email: '', message: '' }

function validate(form) {
  const errors = {}
  if (!form.name.trim()) errors.name = 'Please enter your name.'
  if (!form.email.trim()) {
    errors.email = 'Please enter your email.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = 'Please enter a valid email address.'
  }
  if (!form.message.trim()) {
    errors.message = 'Please write a short message.'
  } else if (form.message.trim().length < 10) {
    errors.message = 'Message should be at least 10 characters.'
  }
  return errors
}

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sent

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const nextErrors = validate(form)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length === 0) {
      // NOTE: no backend/email service is connected yet.
      // Wire this up to an email service (e.g. EmailJS, Formspree, or a
      // custom API route) — this handler already validates and is ready
      // to send `form` to that service.
      setStatus('sent')
      setForm(initialForm)
      setTimeout(() => setStatus('idle'), 4000)
    }
  }

  return (
    <section id="contact" className="section">
      <div className="container">
        <motion.div
          className="section-head"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
        >
          <span className="eyebrow">Contact</span>
          <h2 className="section-title">Let's Work Together</h2>
          <p className="section-sub">
            Have a project, opportunity, or idea? I'd love to hear about it.
          </p>
        </motion.div>

        <div className="contact-grid">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          >
            <div className="contact-info-list">
              <div className="contact-info-item">
                <span className="contact-info-icon">
                  <FiMapPin />
                </span>
                <span>
                  <div className="contact-info-label">Location</div>
                  <div className="contact-info-value">{personal.location}</div>
                </span>
              </div>

              <a className="contact-info-item" href={`tel:${personal.phone.replace(/\s/g, '')}`}>
                <span className="contact-info-icon">
                  <FiPhone />
                </span>
                <span>
                  <div className="contact-info-label">Phone</div>
                  <div className="contact-info-value">{personal.phone}</div>
                </span>
              </a>

              <a
                className="contact-info-item"
                href={personal.github}
                target="_blank"
                rel="noreferrer"
              >
                <span className="contact-info-icon">
                  <FiGithub />
                </span>
                <span>
                  <div className="contact-info-label">GitHub</div>
                  <div className="contact-info-value">{personal.githubHandle}</div>
                </span>
              </a>

              <a
                className="contact-info-item"
                href={personal.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                <span className="contact-info-icon">
                  <FiLinkedin />
                </span>
                <span>
                  <div className="contact-info-label">LinkedIn</div>
                  <div className="contact-info-value">{personal.linkedinHandle}</div>
                </span>
              </a>
            </div>
          </motion.div>

          <motion.form
            className="contact-form"
            onSubmit={handleSubmit}
            noValidate
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          >
            <div className="form-row">
              <div className={`field ${errors.name ? 'has-error' : ''}`}>
                <label htmlFor="name">Name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  aria-invalid={!!errors.name}
                />
                {errors.name && <span className="field-error">{errors.name}</span>}
              </div>

              <div className={`field ${errors.email ? 'has-error' : ''}`}>
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  aria-invalid={!!errors.email}
                />
                {errors.email && <span className="field-error">{errors.email}</span>}
              </div>
            </div>

            <div className={`field ${errors.message ? 'has-error' : ''}`}>
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows={5}
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me about your project or opportunity..."
                aria-invalid={!!errors.message}
              />
              {errors.message && <span className="field-error">{errors.message}</span>}
            </div>

            <button className="btn btn-primary" type="submit" style={{ width: '100%' }}>
              <FiSend /> Send Message
            </button>

            {status === 'sent' && (
              <p className="form-status" role="status">
                Thanks — your message has been noted. I'll get back to you soon.
              </p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  )
}
