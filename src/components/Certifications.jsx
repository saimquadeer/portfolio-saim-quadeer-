import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { Award, CheckCircle, BookOpen, Clock } from 'lucide-react'

const certifications = [
  {
    id: 1,
    title: 'Microsoft Azure Data Fundamentals',
    code: 'DP-900',
    issuer: 'Microsoft',
    type: 'certification',
    status: 'completed',
    icon: '🔷',
    color: '#0078d4',
    description: 'Validates foundational knowledge of core data concepts and Microsoft Azure data services including data storage, analytics, and processing.',
    skills: ['Azure Storage', 'Azure SQL', 'Cosmos DB', 'Azure Analytics'],
  },
  {
    id: 2,
    title: 'Software Engineering',
    code: 'Academic Course',
    issuer: 'University Coursework',
    type: 'course',
    status: 'completed',
    icon: '⚙️',
    color: '#3b82f6',
    description: 'In-depth study of software development lifecycle, design patterns, agile methodologies, and software project management.',
    skills: ['SDLC', 'Design Patterns', 'Agile', 'UML'],
  },
  {
    id: 3,
    title: 'Database Management Systems',
    code: 'Academic Course',
    issuer: 'University Coursework',
    type: 'course',
    status: 'completed',
    icon: '🗄️',
    color: '#10b981',
    description: 'Comprehensive study of database design, relational models, SQL, normalization, and transaction management.',
    skills: ['SQL', 'Normalization', 'Transactions', 'Relational Model'],
  },
  {
    id: 4,
    title: 'Cloud Computing',
    code: 'Academic Course',
    issuer: 'University Coursework',
    type: 'course',
    status: 'completed',
    icon: '☁️',
    color: '#8b5cf6',
    description: 'Foundation in cloud computing concepts including service models (IaaS, PaaS, SaaS), deployment models, and cloud architecture principles.',
    skills: ['IaaS', 'PaaS', 'SaaS', 'Cloud Architecture'],
  },
]

const statusConfig = {
  completed: { label: 'Completed', icon: CheckCircle, color: '#10b981' },
  'in-progress': { label: 'In Progress', icon: Clock, color: '#f59e0b' },
}

export default function Certifications() {
  const [ref, inView] = useInView(0.1)

  return (
    <section
      id="certifications"
      className="section-padding relative overflow-hidden"
      ref={ref}
      style={{ background: 'linear-gradient(180deg, #080b14 0%, #0a0d1a 100%)' }}
    >
      <div className="glow-orb"
        style={{ width: '350px', height: '350px', background: 'rgba(139,92,246,0.05)', top: '20%', right: '-80px' }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <div className="section-label justify-center mb-4">Credentials</div>
          <h2 className="font-grotesk text-4xl md:text-5xl font-bold text-white mb-4">
            Certifications &amp; <span className="gradient-text">Learning</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Verified credentials and academic achievements that validate my technical knowledge.
          </p>
        </motion.div>

        {/* Cards grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {certifications.map((cert, i) => {
            const StatusIcon = statusConfig[cert.status].icon
            return (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="glass-card glass-card-hover rounded-2xl p-6 relative overflow-hidden group"
                style={{ border: `1px solid ${cert.color}25` }}
              >
                {/* BG */}
                <div className="absolute inset-0 pointer-events-none"
                  style={{ background: `radial-gradient(circle at top left, ${cert.color}08, transparent 60%)` }}
                />
                <div className="absolute top-0 left-0 right-0 h-0.5 rounded-t-2xl"
                  style={{ background: `linear-gradient(90deg, ${cert.color}, transparent)` }}
                />

                <div className="relative">
                  {/* Type badge */}
                  <div className="flex items-start justify-between mb-5">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                        style={{ background: `${cert.color}18`, border: `1px solid ${cert.color}30` }}
                      >
                        {cert.icon}
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          {cert.type === 'certification' ? (
                            <Award size={12} style={{ color: cert.color }} />
                          ) : (
                            <BookOpen size={12} style={{ color: cert.color }} />
                          )}
                          <span className="text-xs font-semibold uppercase tracking-widest"
                            style={{ color: cert.color }}>
                            {cert.type === 'certification' ? 'Certification' : 'Course'}
                          </span>
                        </div>
                        <span
                          className="font-code text-xs px-2 py-0.5 rounded"
                          style={{
                            background: `${cert.color}15`,
                            color: `${cert.color}dd`,
                            border: `1px solid ${cert.color}20`,
                          }}
                        >
                          {cert.code}
                        </span>
                      </div>
                    </div>

                    {/* Status */}
                    <div className="flex items-center gap-1.5">
                      <StatusIcon size={13} style={{ color: statusConfig[cert.status].color }} />
                      <span className="text-xs font-semibold" style={{ color: statusConfig[cert.status].color }}>
                        {statusConfig[cert.status].label}
                      </span>
                    </div>
                  </div>

                  <h3 className="font-grotesk font-bold text-lg text-white mb-1">{cert.title}</h3>
                  <p className="text-slate-500 text-sm mb-4">{cert.issuer}</p>
                  <p className="text-slate-400 text-sm leading-relaxed mb-5">{cert.description}</p>

                  {/* Skill chips */}
                  <div className="flex flex-wrap gap-2">
                    {cert.skills.map(skill => (
                      <span
                        key={skill}
                        className="text-xs px-2.5 py-1 rounded-full"
                        style={{
                          background: `${cert.color}10`,
                          color: `${cert.color}bb`,
                          border: `1px solid ${cert.color}20`,
                        }}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
          className="text-center text-slate-600 text-sm mt-10"
        >
          * Only verified credentials are displayed. Coursework reflects university academic learning.
        </motion.p>
      </div>
    </section>
  )
}
