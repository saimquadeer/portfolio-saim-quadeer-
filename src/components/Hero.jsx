import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Download, ArrowRight, ChevronDown, Sparkles } from 'lucide-react'

// Brand SVG icons
const GithubIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
  </svg>
)

const LinkedinIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
)

const typingStrings = [
  'Software Developer',
  'Cloud Technology Enthusiast',
  'AI & Machine Learning Explorer',
  'Problem Solver',
]

function TypingEffect() {
  const [currentString, setCurrentString] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const [pause, setPause] = useState(false)
  const timeoutRef = useRef(null)

  useEffect(() => {
    if (pause) {
      timeoutRef.current = setTimeout(() => {
        setPause(false)
        setIsDeleting(true)
      }, 2000)
      return () => clearTimeout(timeoutRef.current)
    }

    const target = typingStrings[currentString]
    const speed = isDeleting ? 40 : 70

    timeoutRef.current = setTimeout(() => {
      if (!isDeleting) {
        setDisplayed(target.slice(0, displayed.length + 1))
        if (displayed.length + 1 === target.length) {
          setPause(true)
        }
      } else {
        setDisplayed(target.slice(0, displayed.length - 1))
        if (displayed.length === 0) {
          setIsDeleting(false)
          setCurrentString((prev) => (prev + 1) % typingStrings.length)
        }
      }
    }, speed)
    return () => clearTimeout(timeoutRef.current)
  }, [displayed, isDeleting, pause, currentString])

  return (
    <span className="font-code text-lg md:text-xl" style={{ color: '#60a5fa' }}>
      {displayed}
      <span className="typing-cursor" />
    </span>
  )
}

// Floating particle
function Particle({ style }) {
  return (
    <motion.div
      className="particle"
      style={style}
      animate={{
        y: [0, -30, 0],
        x: [0, Math.random() > 0.5 ? 15 : -15, 0],
        opacity: [0.3, 0.7, 0.3],
      }}
      transition={{
        duration: 4 + Math.random() * 4,
        repeat: Infinity,
        delay: Math.random() * 4,
        ease: 'easeInOut',
      }}
    />
  )
}

const particles = Array.from({ length: 20 }, (_, i) => ({
  left: `${Math.random() * 100}%`,
  top: `${Math.random() * 100}%`,
  width: `${2 + Math.random() * 4}px`,
  height: `${2 + Math.random() * 4}px`,
  background: i % 3 === 0 ? '#3b82f6' : i % 3 === 1 ? '#8b5cf6' : '#06b6d4',
  borderRadius: '50%',
}))

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        background: 'radial-gradient(ellipse at 50% 0%, #0f1a35 0%, #080b14 70%)',
      }}
    >
      {/* Background glow orbs */}
      <div
        className="glow-orb"
        style={{
          width: '600px',
          height: '600px',
          background: 'rgba(59,130,246,0.08)',
          top: '-100px',
          left: '-100px',
        }}
      />
      <div
        className="glow-orb"
        style={{
          width: '500px',
          height: '500px',
          background: 'rgba(139,92,246,0.07)',
          bottom: '0',
          right: '-50px',
        }}
      />

      {/* Animated grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(59,130,246,1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(59,130,246,1) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Particles */}
      {particles.map((style, i) => (
        <Particle key={i} style={style} />
      ))}

      {/* Main content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center min-h-[85vh] py-20">
          {/* Left: Text content */}
          <div>
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8"
              style={{
                background: 'rgba(59,130,246,0.1)',
                border: '1px solid rgba(59,130,246,0.25)',
              }}
            >
              <Sparkles size={14} className="text-blue-400" />
              <span className="text-blue-300 text-sm font-medium">Available for opportunities</span>
              <span
                className="w-2 h-2 rounded-full bg-green-400"
                style={{ boxShadow: '0 0 8px #4ade80' }}
              />
            </motion.div>

            {/* Main heading */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.7 }}
              className="font-grotesk text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-4"
            >
              <span className="text-white">Hi, I'm </span>
              <span className="gradient-text">Saim Quadeer.</span>
            </motion.h1>

            {/* Subheading */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="text-slate-400 text-base md:text-lg mb-6 font-medium"
            >
              Software Engineering Student &nbsp;•&nbsp; Aspiring Software Developer &nbsp;•&nbsp; Cloud &amp; AI Enthusiast
            </motion.p>

            {/* Typing effect */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mb-6 h-8 flex items-center"
            >
              <TypingEffect />
            </motion.div>

            {/* Introduction */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="text-slate-400 text-base md:text-lg leading-relaxed mb-10 max-w-xl"
            >
              I build practical digital solutions by combining{' '}
              <span className="text-blue-400 font-medium">software engineering</span>,{' '}
              <span className="text-violet-400 font-medium">cloud technologies</span>,{' '}
              <span className="text-cyan-400 font-medium">databases</span>, and{' '}
              <span className="text-blue-300 font-medium">artificial intelligence</span>.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.75 }}
              className="flex flex-wrap gap-4 mb-10"
            >
              <a
                href="/resume.pdf"
                download
                className="btn-primary"
              >
                <Download size={16} />
                <span>Download Resume</span>
              </a>
              <a
                href="#projects"
                onClick={(e) => { e.preventDefault(); document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' }) }}
                className="btn-secondary"
              >
                <span>View My Projects</span>
                <ArrowRight size={16} />
              </a>
            </motion.div>

            {/* Social links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
              className="flex items-center gap-4"
            >
              <span className="text-slate-500 text-sm">Find me on</span>
              <div className="flex items-center gap-3">
                {[
                  { href: 'https://github.com/YOUR_GITHUB_USERNAME', icon: GithubIcon, label: 'GitHub' },
                  { href: 'https://linkedin.com/in/YOUR_LINKEDIN', icon: LinkedinIcon, label: 'LinkedIn' },
                ].map(({ href, icon: Icon, label }) => (
                  <motion.a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-10 h-10 rounded-xl flex items-center justify-center transition-all"
                    style={{
                      background: 'rgba(59,130,246,0.08)',
                      border: '1px solid rgba(59,130,246,0.2)',
                      color: '#93c5fd',
                    }}
                    aria-label={label}
                  >
                    <Icon size={18} />
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right: Profile image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, x: 50 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.8, ease: 'easeOut' }}
            className="hidden lg:flex justify-center items-center relative"
          >
            {/* Rotating ring */}
            <motion.div
              className="absolute"
              style={{
                width: '420px',
                height: '420px',
                borderRadius: '50%',
                border: '1px dashed rgba(59,130,246,0.25)',
              }}
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
            />
            <motion.div
              className="absolute"
              style={{
                width: '360px',
                height: '360px',
                borderRadius: '50%',
                border: '1px dashed rgba(139,92,246,0.2)',
              }}
              animate={{ rotate: -360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            />

            {/* Glow behind image */}
            <div
              className="absolute rounded-full"
              style={{
                width: '280px',
                height: '280px',
                background: 'radial-gradient(circle, rgba(59,130,246,0.25) 0%, transparent 70%)',
                filter: 'blur(30px)',
              }}
            />

            {/* Profile image */}
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="relative"
            >
              <div
                className="relative rounded-3xl overflow-hidden"
                style={{
                  width: '280px',
                  height: '310px',
                  background: 'linear-gradient(135deg, rgba(59,130,246,0.15), rgba(139,92,246,0.15))',
                  border: '1px solid rgba(59,130,246,0.25)',
                  boxShadow: '0 20px 60px rgba(59,130,246,0.2), 0 0 0 1px rgba(139,92,246,0.1)',
                }}
              >
                {/* Placeholder avatar */}
                <div className="w-full h-full flex flex-col items-center justify-center gap-4">
                  <div
                    className="w-28 h-28 rounded-full flex items-center justify-center text-5xl font-bold font-grotesk"
                    style={{
                      background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
                      color: 'white',
                    }}
                  >
                    SQ
                  </div>
                  <div className="text-center px-4">
                    <p className="text-white font-grotesk font-semibold text-lg">Saim Quadeer</p>
                    <p className="text-slate-400 text-sm">Software Engineering Student</p>
                  </div>
                  <div
                    className="text-xs text-blue-400 px-3 py-1 rounded-full font-code"
                    style={{ background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.2)' }}
                  >
                    📌 Replace with your photo
                  </div>
                </div>
              </div>

              {/* Floating badges */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.2 }}
                className="absolute -left-16 top-10 glass-card px-3 py-2 flex items-center gap-2 rounded-xl"
                style={{ border: '1px solid rgba(59,130,246,0.2)' }}
              >
                <span className="text-lg">☁️</span>
                <div>
                  <p className="text-white text-xs font-semibold">Azure</p>
                  <p className="text-slate-400 text-xs">DP-900</p>
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.4 }}
                className="absolute -right-16 bottom-20 glass-card px-3 py-2 flex items-center gap-2 rounded-xl"
                style={{ border: '1px solid rgba(139,92,246,0.2)' }}
              >
                <span className="text-lg">🤖</span>
                <div>
                  <p className="text-white text-xs font-semibold">AI/ML</p>
                  <p className="text-slate-400 text-xs">Explorer</p>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer"
        onClick={() => document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <span className="text-slate-500 text-xs tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ChevronDown size={20} className="text-blue-500" />
        </motion.div>
      </motion.div>
    </section>
  )
}
