import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'

const skillCategories = [
  {
    title: 'Programming',
    emoji: '💻',
    color: '#3b82f6',
    gradient: 'from-blue-500/20 to-blue-600/5',
    border: 'rgba(59,130,246,0.2)',
    skills: [
      { name: 'Python', icon: '🐍' },
      { name: 'Java', icon: '☕' },
      { name: 'C/C++', icon: '⚡' },
      { name: 'JavaScript', icon: '🟨' },
    ],
  },
  {
    title: 'Web Development',
    emoji: '🌐',
    color: '#06b6d4',
    gradient: 'from-cyan-500/20 to-cyan-600/5',
    border: 'rgba(6,182,212,0.2)',
    skills: [
      { name: 'HTML5', icon: '🏷️' },
      { name: 'CSS3', icon: '🎨' },
      { name: 'JavaScript', icon: '⚡' },
      { name: 'React', icon: '⚛️' },
    ],
  },
  {
    title: 'Database',
    emoji: '🗄️',
    color: '#10b981',
    gradient: 'from-emerald-500/20 to-emerald-600/5',
    border: 'rgba(16,185,129,0.2)',
    skills: [
      { name: 'MySQL', icon: '🐬' },
      { name: 'DBMS', icon: '📊' },
      { name: 'SQL', icon: '📋' },
      { name: 'Relational DB', icon: '🔗' },
    ],
  },
  {
    title: 'Cloud & Tools',
    emoji: '☁️',
    color: '#8b5cf6',
    gradient: 'from-violet-500/20 to-violet-600/5',
    border: 'rgba(139,92,246,0.2)',
    skills: [
      { name: 'Microsoft Azure', icon: '🔷' },
      { name: 'Azure DP-900', icon: '📜' },
      { name: 'Cloud Computing', icon: '⚡' },
      { name: 'Git & GitHub', icon: '🐙' },
    ],
  },
  {
    title: 'Core Concepts',
    emoji: '🧠',
    color: '#f59e0b',
    gradient: 'from-amber-500/20 to-amber-600/5',
    border: 'rgba(245,158,11,0.2)',
    skills: [
      { name: 'Software Engineering', icon: '🛠️' },
      { name: 'Data Structures & Algorithms', icon: '📐' },
      { name: 'AI/ML Fundamentals', icon: '🤖' },
      { name: 'OOP Concepts', icon: '🔮' },
    ],
  },
]

export default function Skills() {
  const [ref, inView] = useInView(0.1)

  return (
    <section
      id="skills"
      className="section-padding relative overflow-hidden"
      ref={ref}
      style={{ background: 'linear-gradient(180deg, #080b14 0%, #0a0d1a 100%)' }}
    >
      <div
        className="glow-orb"
        style={{ width: '500px', height: '500px', background: 'rgba(59,130,246,0.04)', top: '50%', left: '-150px', transform: 'translateY(-50%)' }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <div className="section-label justify-center mb-4">Technical Skills</div>
          <h2 className="font-grotesk text-4xl md:text-5xl font-bold text-white mb-4">
            Tools & <span className="gradient-text">Technologies</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            A curated set of languages, frameworks, and technologies I work with and continuously learn.
          </p>
        </motion.div>

        {/* Categories grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: catIndex * 0.1, duration: 0.6 }}
              className="glass-card glass-card-hover rounded-2xl p-6 relative overflow-hidden"
              style={{ border: `1px solid ${category.border}` }}
            >
              {/* Background gradient */}
              <div
                className="absolute inset-0 opacity-50 pointer-events-none"
                style={{
                  background: `radial-gradient(circle at top left, ${category.color}08, transparent 70%)`,
                }}
              />

              {/* Header */}
              <div className="flex items-center gap-3 mb-6 relative">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
                  style={{
                    background: `${category.color}18`,
                    border: `1px solid ${category.color}30`,
                  }}
                >
                  {category.emoji}
                </div>
                <div>
                  <h3 className="font-grotesk font-bold text-white text-base">{category.title}</h3>
                  <p className="text-slate-500 text-xs">{category.skills.length} skills</p>
                </div>
              </div>

              {/* Skills */}
              <div className="grid grid-cols-2 gap-2 relative">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: catIndex * 0.1 + skillIndex * 0.05 + 0.3 }}
                    whileHover={{ scale: 1.03, y: -2 }}
                    className="flex items-center gap-2 px-3 py-2.5 rounded-xl transition-all cursor-default"
                    style={{
                      background: `${category.color}10`,
                      border: `1px solid ${category.color}20`,
                    }}
                  >
                    <span className="text-sm">{skill.icon}</span>
                    <span
                      className="text-xs font-medium truncate"
                      style={{ color: `${category.color}dd` }}
                    >
                      {skill.name}
                    </span>
                  </motion.div>
                ))}
              </div>

              {/* Accent line */}
              <div
                className="absolute top-0 left-0 right-0 h-0.5 rounded-t-2xl"
                style={{ background: `linear-gradient(90deg, ${category.color}, transparent)` }}
              />
            </motion.div>
          ))}

          {/* Currently Learning card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="glass-card rounded-2xl p-6 relative overflow-hidden col-span-1 md:col-span-2 lg:col-span-1"
            style={{ border: '1px solid rgba(99,102,241,0.2)' }}
          >
            <div className="absolute inset-0 opacity-50 pointer-events-none"
              style={{ background: 'radial-gradient(circle at top left, rgba(99,102,241,0.08), transparent 70%)' }}
            />
            <div className="relative">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
                  style={{ background: 'rgba(99,102,241,0.15)', border: '1px solid rgba(99,102,241,0.3)' }}>
                  🚀
                </div>
                <div>
                  <h3 className="font-grotesk font-bold text-white text-base">Currently Exploring</h3>
                  <p className="text-slate-500 text-xs">Always learning</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {['Advanced React', 'Node.js', 'Azure Services', 'Machine Learning', 'REST APIs', 'TypeScript'].map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1.5 rounded-full text-xs font-medium"
                    style={{
                      background: 'rgba(99,102,241,0.1)',
                      border: '1px solid rgba(99,102,241,0.25)',
                      color: '#a5b4fc',
                    }}
                  >
                    {item}
                  </span>
                ))}
              </div>
              <p className="text-slate-500 text-xs mt-4 leading-relaxed">
                Continuously expanding my skill set by working on real-world projects and exploring new technologies in the developer ecosystem.
              </p>
            </div>
            <div className="absolute top-0 left-0 right-0 h-0.5 rounded-t-2xl"
              style={{ background: 'linear-gradient(90deg, #6366f1, #8b5cf6, transparent)' }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
