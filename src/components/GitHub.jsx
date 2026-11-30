import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { ExternalLink, Star, GitFork, Users, ArrowRight } from 'lucide-react'

const GithubIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
  </svg>
)

const repos = [
  {
    name: 'Agri-AI-366',
    description: 'An AI-powered agricultural platform with intelligent farming insights and digital assistance.',
    topics: ['AI', 'Web Development', 'Cloud', 'Database'],
    url: 'https://github.com/ashish-987/Agri-AI-366',
    color: '#10b981',
  },
  {
    name: 'Your-Repo-2',
    description: '[Add your repository here — link your GitHub projects to showcase your work to recruiters.]',
    topics: ['Add', 'Tags'],
    url: '#',
    color: '#3b82f6',
  },
  {
    name: 'Your-Repo-3',
    description: '[Add your repository here — link your GitHub projects to showcase your work to recruiters.]',
    topics: ['Add', 'Tags'],
    url: '#',
    color: '#8b5cf6',
  },
]

export default function GitHub() {
  const [ref, inView] = useInView(0.1)

  return (
    <section
      id="github"
      className="section-padding relative overflow-hidden"
      ref={ref}
      style={{ background: 'linear-gradient(180deg, #080b14 0%, #0a0d1a 100%)' }}
    >
      <div className="glow-orb"
        style={{ width: '400px', height: '400px', background: 'rgba(59,130,246,0.04)', top: '20%', right: '-100px' }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <div className="section-label justify-center mb-4">Open Source</div>
          <h2 className="font-grotesk text-4xl md:text-5xl font-bold text-white mb-4">
            GitHub &amp; <span className="gradient-text">Activity</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Explore my repositories, contributions, and open-source work.
          </p>
        </motion.div>

        {/* GitHub profile card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1 }}
          className="glass-card rounded-2xl p-6 md:p-8 mb-10 relative overflow-hidden"
          style={{ border: '1px solid rgba(59,130,246,0.2)' }}
        >
          <div className="absolute top-0 left-0 right-0 h-0.5"
            style={{ background: 'linear-gradient(90deg, #3b82f6, #8b5cf6, transparent)' }}
          />
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
            {/* Avatar placeholder */}
            <div
              className="w-20 h-20 rounded-2xl flex items-center justify-center text-3xl flex-shrink-0"
              style={{ background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.2)' }}
            >
              <GithubIcon size={36} className="text-blue-400" />
            </div>
            <div className="flex-1 text-center md:text-left">
              <h3 className="font-grotesk font-bold text-2xl text-white mb-1">YOUR_GITHUB_USERNAME</h3>
              <p className="text-blue-400 text-sm mb-3 font-code">github.com/YOUR_GITHUB_USERNAME</p>
              <p className="text-slate-400 text-sm mb-5 max-w-xl">
                Software Engineering student sharing code, projects, and learning experiments on GitHub. 
                📝 Replace <code className="font-code text-blue-400">YOUR_GITHUB_USERNAME</code> with your actual GitHub username.
              </p>
              <div className="flex flex-wrap justify-center md:justify-start gap-3">
                <a
                  href="https://github.com/YOUR_GITHUB_USERNAME"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary text-sm py-2.5"
                >
                  <GithubIcon size={15} />
                  <span>View Profile</span>
                  <ExternalLink size={13} />
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Contribution graph placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="glass-card rounded-2xl p-6 mb-10 relative overflow-hidden"
          style={{ border: '1px solid rgba(59,130,246,0.15)' }}
        >
          <h4 className="font-grotesk font-semibold text-white mb-4 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-400" />
            Contribution Activity
          </h4>
          {/* Faux contribution graph */}
          <div className="relative">
            <div className="grid gap-1 overflow-hidden" style={{ gridTemplateColumns: 'repeat(52, 1fr)' }}>
              {Array.from({ length: 364 }, (_, i) => {
                const r = Math.random()
                const bg = r > 0.8 ? '#10b981' : r > 0.6 ? '#059669' : r > 0.4 ? '#047857' : r > 0.25 ? '#064e3b' : '#0f1a2a'
                const opacity = r > 0.8 ? 1 : r > 0.6 ? 0.7 : r > 0.4 ? 0.5 : r > 0.25 ? 0.3 : 0.15
                return (
                  <div
                    key={i}
                    className="rounded-sm"
                    style={{
                      height: '11px',
                      background: bg,
                      opacity,
                    }}
                    title={`Day ${i + 1}`}
                  />
                )
              })}
            </div>
            {/* Overlay note */}
            <div className="absolute inset-0 flex items-center justify-center rounded-xl"
              style={{ background: 'rgba(8,11,20,0.7)', backdropFilter: 'blur(2px)' }}>
              <div className="text-center">
                <GithubIcon size={28} className="text-blue-400 mx-auto mb-3" />
                <p className="text-white font-semibold mb-1">Contribution Graph</p>
                <p className="text-slate-400 text-sm">
                  Visit your GitHub profile to view real contribution data
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Repos */}
        <div className="grid md:grid-cols-3 gap-5">
          {repos.map((repo, i) => (
            <motion.a
              key={repo.name}
              href={repo.url}
              target={repo.url !== '#' ? '_blank' : undefined}
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 + i * 0.1 }}
              whileHover={{ y: -4 }}
              className="glass-card rounded-xl p-5 block relative overflow-hidden transition-all group"
              style={{ border: `1px solid ${repo.color}20` }}
            >
              <div className="absolute top-0 left-0 right-0 h-0.5"
                style={{ background: `linear-gradient(90deg, ${repo.color}, transparent)` }}
              />
              <div className="flex items-start justify-between mb-3">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{ background: `${repo.color}15`, border: `1px solid ${repo.color}25` }}>
                  <GithubIcon size={16} style={{ color: repo.color }} />
                </div>
                <ExternalLink size={14} className="text-slate-600 group-hover:text-blue-400 transition-colors" />
              </div>
              <h4 className="font-grotesk font-bold text-white text-sm mb-2 font-code">{repo.name}</h4>
              <p className="text-slate-500 text-xs leading-relaxed mb-4">{repo.description}</p>
              <div className="flex flex-wrap gap-1.5">
                {repo.topics.map(t => (
                  <span
                    key={t}
                    className="text-xs px-2 py-0.5 rounded-full"
                    style={{
                      background: `${repo.color}10`,
                      color: `${repo.color}cc`,
                      border: `1px solid ${repo.color}20`,
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.a>
          ))}
        </div>

        {/* Note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          className="text-center mt-10"
        >
          <a
            href="https://github.com/YOUR_GITHUB_USERNAME"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary inline-flex"
          >
            <GithubIcon size={15} />
            <span>All Repositories</span>
            <ArrowRight size={15} />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
