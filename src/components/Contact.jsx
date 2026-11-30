import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { Mail, Send, MessageSquare, MapPin, Sparkles } from 'lucide-react'

const GithubIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
  </svg>
)

const LinkedinIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
)

const contactInfo = [
  {
    icon: Mail,
    label: 'Email',
    value: 'your.email@example.com',
    href: 'mailto:your.email@example.com',
    color: '#3b82f6',
    note: 'Replace with your real email',
  },
  {
    icon: LinkedinIcon,
    label: 'LinkedIn',
    value: 'linkedin.com/in/YOUR_PROFILE',
    href: 'https://linkedin.com/in/YOUR_LINKEDIN_USERNAME',
    color: '#0077b5',
    note: 'Replace with your LinkedIn URL',
  },
  {
    icon: GithubIcon,
    label: 'GitHub',
    value: 'github.com/YOUR_USERNAME',
    href: 'https://github.com/YOUR_GITHUB_USERNAME',
    color: '#6e40c9',
    note: 'Replace with your GitHub URL',
  },
]

export default function Contact() {
  const [ref, inView] = useInView(0.1)
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [sending, setSending] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSending(true)
    // Simulate submission delay (wire up to EmailJS / Formspree / backend later)
    await new Promise(r => setTimeout(r, 1200))
    setSending(false)
    setSubmitted(true)
    setForm({ name: '', email: '', subject: '', message: '' })
  }

  return (
    <section
      id="contact"
      className="section-padding relative overflow-hidden"
      ref={ref}
      style={{ background: 'linear-gradient(180deg, #0a0d1a 0%, #080b14 100%)' }}
    >
      <div className="glow-orb"
        style={{ width: '500px', height: '500px', background: 'rgba(59,130,246,0.06)', top: '20%', left: '-150px' }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <div className="section-label justify-center mb-4">Get In Touch</div>
          <h2 className="font-grotesk text-4xl md:text-5xl font-bold text-white mb-4">
            Let's Build Something{' '}
            <span className="gradient-text">Amazing Together.</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            Whether you have a project idea, an opportunity, or just want to connect — I'd love to hear from you.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            {/* CTA card */}
            <div
              className="glass-card rounded-2xl p-6 mb-8 relative overflow-hidden"
              style={{ border: '1px solid rgba(59,130,246,0.2)' }}
            >
              <div className="absolute inset-0 pointer-events-none"
                style={{ background: 'radial-gradient(circle at top left, rgba(59,130,246,0.08), transparent 70%)' }}
              />
              <div className="relative">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ background: 'rgba(59,130,246,0.15)', border: '1px solid rgba(59,130,246,0.3)' }}>
                    <Sparkles size={18} className="text-blue-400" />
                  </div>
                  <h3 className="font-grotesk font-bold text-white">Open to Opportunities</h3>
                </div>
                <p className="text-slate-400 text-sm leading-relaxed">
                  I'm actively looking for internships, part-time, and entry-level software development roles. 
                  I'm also open to collaborating on interesting projects and open-source contributions.
                </p>
              </div>
            </div>

            {/* Contact methods */}
            <div className="space-y-4">
              {contactInfo.map((item, i) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.1 * i + 0.2 }}
                  whileHover={{ x: 4 }}
                  className="flex items-center gap-4 glass-card rounded-xl p-4 group transition-all"
                  style={{ border: `1px solid ${item.color}20` }}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform"
                    style={{ background: `${item.color}15`, border: `1px solid ${item.color}30` }}
                  >
                    <item.icon size={18} style={{ color: item.color }} />
                  </div>
                  <div>
                    <p className="text-slate-500 text-xs uppercase tracking-wider font-semibold">{item.label}</p>
                    <p className="text-white font-medium text-sm">{item.value}</p>
                    <p className="text-slate-600 text-xs">{item.note}</p>
                  </div>
                </motion.a>
              ))}
            </div>

            <div className="flex items-center gap-2 mt-8">
              <MapPin size={14} className="text-blue-400" />
              <span className="text-slate-400 text-sm">[Your City, Country]</span>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <div
              className="glass-card rounded-2xl p-6 md:p-8 relative overflow-hidden"
              style={{ border: '1px solid rgba(59,130,246,0.15)' }}
            >
              <div className="absolute top-0 left-0 right-0 h-0.5"
                style={{ background: 'linear-gradient(90deg, #3b82f6, #8b5cf6, transparent)' }}
              />

              <div className="flex items-center gap-3 mb-6">
                <MessageSquare size={18} className="text-blue-400" />
                <h3 className="font-grotesk font-bold text-white">Send a Message</h3>
              </div>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="text-5xl mb-4">🎉</div>
                  <h4 className="font-grotesk font-bold text-white text-xl mb-2">Message Sent!</h4>
                  <p className="text-slate-400">Thank you for reaching out. I'll get back to you as soon as possible!</p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="btn-secondary mt-6 text-sm"
                  >
                    Send Another
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-slate-400 text-xs font-medium mb-2 uppercase tracking-wider">Name *</label>
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        placeholder="Your name"
                        className="form-input"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-400 text-xs font-medium mb-2 uppercase tracking-wider">Email *</label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                        placeholder="your@email.com"
                        className="form-input"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-slate-400 text-xs font-medium mb-2 uppercase tracking-wider">Subject *</label>
                    <input
                      type="text"
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      required
                      placeholder="What's this about?"
                      className="form-input"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 text-xs font-medium mb-2 uppercase tracking-wider">Message *</label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      placeholder="Your message here..."
                      className="form-input resize-none"
                    />
                  </div>
                  <motion.button
                    type="submit"
                    disabled={sending}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="btn-primary w-full justify-center"
                  >
                    {sending ? (
                      <>
                        <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send size={16} />
                        <span>Send Message</span>
                      </>
                    )}
                  </motion.button>
                  <p className="text-slate-600 text-xs text-center mt-2">
                    * To wire up the form backend, integrate <a href="https://formspree.io" target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">Formspree</a> or <a href="https://www.emailjs.com" target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">EmailJS</a>.
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
