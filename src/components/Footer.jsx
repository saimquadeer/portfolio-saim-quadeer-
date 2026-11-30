import { motion } from 'framer-motion'
import { Mail, Heart, ArrowUp } from 'lucide-react'

const GithubIcon = ({ size = 17 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
  </svg>
)

const LinkedinIcon = ({ size = 17 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
)

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Education', href: '#education' },
  { label: 'GitHub', href: '#github' },
  { label: 'Contact', href: '#contact' },
]

const socials = [
  { href: 'https://github.com/YOUR_GITHUB_USERNAME', icon: GithubIcon, label: 'GitHub' },
  { href: 'https://linkedin.com/in/YOUR_LINKEDIN_USERNAME', icon: LinkedinIcon, label: 'LinkedIn' },
  { href: 'mailto:your.email@example.com', icon: Mail, label: 'Email' },
]

export default function Footer() {
  return (
    <footer
      className="relative overflow-hidden py-16 border-t"
      style={{
        background: '#06080f',
        borderColor: 'rgba(59,130,246,0.1)',
      }}
    >
      {/* Subtle glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-32"
        style={{
          background: 'radial-gradient(ellipse, rgba(59,130,246,0.08) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
        {/* Top row */}
        <div className="grid md:grid-cols-3 gap-10 mb-14">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center text-white font-bold text-sm font-grotesk"
                style={{ background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)' }}
              >
                SQ
              </div>
              <span className="font-grotesk font-bold text-xl text-white">
                Saim<span className="gradient-text">.</span>
              </span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed mb-5">
              Software Engineering Student building practical digital solutions through code, cloud, and AI.
            </p>
            <div
              className="inline-flex items-center gap-2 text-sm font-medium gradient-text font-grotesk"
            >
              Building. Learning. Innovating.
            </div>
          </div>

          {/* Nav links */}
          <div>
            <h4 className="font-grotesk font-semibold text-white text-sm mb-5">Navigation</h4>
            <nav className="grid grid-cols-2 gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' }) }}
                  className="text-slate-500 hover:text-blue-400 text-sm transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-grotesk font-semibold text-white text-sm mb-5">Connect</h4>
            <div className="flex gap-3 mb-5">
              {socials.map(({ href, icon: Icon, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="w-10 h-10 rounded-xl flex items-center justify-center transition-all"
                  style={{
                    background: 'rgba(59,130,246,0.08)',
                    border: '1px solid rgba(59,130,246,0.2)',
                    color: '#93c5fd',
                  }}
                  aria-label={label}
                >
                  <Icon size={17} />
                </motion.a>
              ))}
            </div>
            <p className="text-slate-600 text-xs leading-relaxed">
              Open to opportunities, collaborations, and conversations about tech.
            </p>
          </div>
        </div>

        {/* Divider */}
        <div
          className="h-px mb-8"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(59,130,246,0.2), transparent)' }}
        />

        {/* Bottom row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-slate-600 text-sm">
          <p>
            Designed &amp; Developed by{' '}
            <span className="gradient-text font-semibold">Saim Quadeer</span>
          </p>
          <p className="flex items-center gap-1.5">
            Built with
            <Heart size={12} className="text-red-500 fill-red-500 mx-0.5" />
            using React, Tailwind CSS &amp; Framer Motion
          </p>
          <p>© {new Date().getFullYear()} Saim Quadeer</p>
        </div>
      </div>
    </footer>
  )
}
