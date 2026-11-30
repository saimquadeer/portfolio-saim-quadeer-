import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { ExternalLink, ArrowRight, Star, GitFork } from 'lucide-react'

const GithubIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
  </svg>
)

const projects = [
  {
    id: 1,
    title: 'Agri-AI',
    subtitle: 'AI-Powered Agricultural Platform',
    description:
      'An AI-powered agricultural platform designed to help users access intelligent agricultural insights and digital farming assistance. Bridges technology and agriculture for smarter, data-driven farming decisions.',
    tags: ['AI/ML', 'Web Development', 'Database', 'Cloud Technologies'],
    github: 'https://github.com/ashish-987/Agri-AI-366',
    live: 'https://agri-ai-366.netlify.app/',
    status: 'Live',
    featured: true,
    emoji: '🌾',
    color: '#10b981',
    gradient: 'from-emerald-500/15 to-green-600/5',
  },
  {
    id: 2,
    title: 'Project 2',
    subtitle: '[Add your project title here]',
    description:
      'Replace this placeholder with your real project description. Include what problem it solves, what technologies were used, and any key outcomes or features.',
    tags: ['Add', 'Your', 'Tech', 'Stack'],
    github: '#',
    live: null,
    status: 'Coming Soon',
    featured: false,
    emoji: '🚀',
    color: '#3b82f6',
    gradient: 'from-blue-500/15 to-blue-600/5',
  },
  {
    id: 3,
    title: 'Project 3',
    subtitle: '[Add your project title here]',
    description:
      'Replace this placeholder with your real project description. Include what problem it solves, what technologies were used, and any key outcomes or features.',
    tags: ['Add', 'Your', 'Tech', 'Stack'],
    github: '#',
    live: null,
    status: 'Coming Soon',
    featured: false,
    emoji: '🛠️',
    color: '#8b5cf6',
    gradient: 'from-violet-500/15 to-violet-600/5',
  },
]

export default function Projects() {
  const [ref, inView] = useInView(0.1)

  return (
    <section
      id="projects"
      className="section-padding relative overflow-hidden"
      ref={ref}
      style={{ background: 'linear-gradient(180deg, #0a0d1a 0%, #080b14 100%)' }}
    >
      <div className="glow-orb"
        style={{ width: '400px', height: '400px', background: 'rgba(16,185,129,0.04)', top: '30%', right: '-100px' }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <div className="section-label justify-center mb-4">Featured Work</div>
          <h2 className="font-grotesk text-4xl md:text-5xl font-bold text-white mb-4">
            Projects &amp; <span className="gradient-text">Builds</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Real-world projects that demonstrate my technical skills and problem-solving ability.
          </p>
        </motion.div>

        {/* Featured project (large) */}
        {projects.filter(p => p.featured).map((project, i) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="glass-card rounded-3xl p-8 md:p-10 mb-8 relative overflow-hidden group"
            style={{ border: `1px solid ${project.color}30` }}
          >
            {/* BG accent */}
            <div className="absolute inset-0 opacity-30 pointer-events-none"
              style={{ background: `radial-gradient(ellipse at top left, ${project.color}10, transparent 70%)` }}
            />
            <div className="absolute top-0 left-0 right-0 h-0.5"
              style={{ background: `linear-gradient(90deg, ${project.color}, transparent)` }}
            />

            <div className="grid lg:grid-cols-2 gap-10 relative">
              {/* Info */}
              <div>
                {/* Badge + emoji */}
                <div className="flex items-center gap-3 mb-6">
                  <span className="text-4xl">{project.emoji}</span>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <Star size={12} className="text-yellow-400 fill-yellow-400" />
                      <span className="text-xs font-semibold text-yellow-400">Featured Project</span>
                    </div>
                    <span
                      className="inline-block px-2 py-0.5 rounded-full text-xs font-semibold"
                      style={{
                        background: `${project.color}20`,
                        color: project.color,
                        border: `1px solid ${project.color}40`,
                      }}
                    >
                      {project.status}
                    </span>
                  </div>
                </div>

                <h3 className="font-grotesk font-bold text-3xl text-white mb-2">{project.title}</h3>
                <p className="text-slate-400 text-sm mb-4" style={{ color: project.color + 'cc' }}>
                  {project.subtitle}
                </p>
                <p className="text-slate-400 leading-relaxed mb-8">{project.description}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tags.map(tag => (
                    <span key={tag} className="skill-tag">{tag}</span>
                  ))}
                </div>

                {/* CTA */}
                <div className="flex flex-wrap gap-3">
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary text-sm py-2.5"
                    >
                      <ExternalLink size={14} />
                      <span>Live Demo</span>
                    </a>
                  )}
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary text-sm py-2.5"
                  >
                    <GithubIcon size={14} />
                    <span>View Code</span>
                  </a>
                </div>
              </div>

              {/* Preview pane */}
              <div className="relative flex items-center justify-center">
                <div
                  className="w-full rounded-2xl overflow-hidden relative"
                  style={{
                    background: `linear-gradient(135deg, ${project.color}08, transparent)`,
                    border: `1px solid ${project.color}20`,
                    minHeight: '240px',
                  }}
                >
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-8">
                    <span className="text-7xl opacity-30">{project.emoji}</span>
                    <div className="text-center">
                      <p className="text-white font-grotesk font-semibold text-lg mb-2">{project.title}</p>
                      <p className="text-slate-500 text-sm">{project.subtitle}</p>
                    </div>
                    <div className="flex gap-3 mt-2">
                      <div className="flex items-center gap-1 text-xs text-slate-500">
                        <Star size={12} className="text-yellow-500" />
                        <span>Open Source</span>
                      </div>
                      <div className="flex items-center gap-1 text-xs text-slate-500">
                        <GitFork size={12} className="text-slate-500" />
                        <span>Contributions Welcome</span>
                      </div>
                    </div>
                  </div>

                  {/* Fake browser bar */}
                  <div className="absolute top-4 left-4 right-4 h-8 rounded-lg flex items-center px-3 gap-2"
                    style={{ background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.05)' }}>
                    <div className="flex gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
                      <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
                      <div className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
                    </div>
                    <div className="flex-1 h-4 rounded bg-white/5 ml-2" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}

        {/* Other project cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {projects.filter(p => !p.featured).map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + i * 0.1 }}
              className="glass-card glass-card-hover rounded-2xl p-6 relative overflow-hidden group"
              style={{ border: `1px solid ${project.color}20` }}
            >
              <div className="absolute inset-0 pointer-events-none"
                style={{ background: `radial-gradient(circle at top left, ${project.color}08, transparent 70%)` }}
              />
              <div className="absolute top-0 left-0 right-0 h-0.5 rounded-t-2xl"
                style={{ background: `linear-gradient(90deg, ${project.color}, transparent)` }}
              />

              <div className="relative">
                <div className="flex items-start justify-between mb-4">
                  <span className="text-3xl">{project.emoji}</span>
                  <span
                    className="text-xs font-semibold px-2.5 py-1 rounded-full"
                    style={{
                      background: `${project.color}15`,
                      color: project.color,
                      border: `1px solid ${project.color}30`,
                    }}
                  >
                    {project.status}
                  </span>
                </div>

                <h3 className="font-grotesk font-bold text-xl text-white mb-1">{project.title}</h3>
                <p className="text-xs mb-3" style={{ color: project.color + 'aa' }}>{project.subtitle}</p>
                <p className="text-slate-500 text-sm leading-relaxed mb-5">{project.description}</p>

                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.tags.map(tag => (
                    <span
                      key={tag}
                      className="text-xs px-2 py-1 rounded-full"
                      style={{
                        background: `${project.color}10`,
                        color: `${project.color}cc`,
                        border: `1px solid ${project.color}20`,
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex gap-2">
                  <a
                    href={project.github}
                    target={project.github !== '#' ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    className="btn-secondary text-xs py-2 px-4"
                  >
                    <GithubIcon size={13} />
                    <span>Code</span>
                  </a>
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary text-xs py-2 px-4"
                    >
                      <ExternalLink size={13} />
                      <span>Live</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
          className="text-center mt-14"
        >
          <p className="text-slate-500 mb-4">Want to see more of my work?</p>
          <a
            href="https://github.com/YOUR_GITHUB_USERNAME"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary inline-flex"
          >
            <GithubIcon size={16} />
            <span>View All on GitHub</span>
            <ArrowRight size={16} />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
