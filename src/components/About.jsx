import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { Code, Cloud, Database, Brain, Rocket, Heart } from 'lucide-react'

const highlights = [
  {
    icon: Code,
    title: 'Full-Stack Development',
    desc: 'Passionate about building end-to-end digital solutions from clean UIs to robust backend systems.',
    color: '#3b82f6',
  },
  {
    icon: Cloud,
    title: 'Cloud Computing',
    desc: 'Exploring Microsoft Azure and cloud architectures to build scalable, resilient applications.',
    color: '#8b5cf6',
  },
  {
    icon: Database,
    title: 'Database Management',
    desc: 'Solid understanding of DBMS concepts, SQL, and relational data modeling with MySQL.',
    color: '#06b6d4',
  },
  {
    icon: Brain,
    title: 'AI & Machine Learning',
    desc: 'Exploring the frontiers of AI-powered applications and intelligent systems development.',
    color: '#a78bfa',
  },
  {
    icon: Rocket,
    title: 'Continuous Learning',
    desc: 'Constantly expanding knowledge across emerging technologies, frameworks, and best practices.',
    color: '#34d399',
  },
  {
    icon: Heart,
    title: 'Problem Solving',
    desc: 'Driven by curiosity and a love for solving complex challenges with elegant, practical solutions.',
    color: '#f472b6',
  },
]

export default function About() {
  const [ref, inView] = useInView(0.15)

  return (
    <section id="about" className="section-padding relative overflow-hidden" ref={ref}>
      {/* Subtle background */}
      <div
        className="glow-orb"
        style={{ width: '400px', height: '400px', background: 'rgba(139,92,246,0.05)', top: '20%', right: '-100px' }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Left: Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <div className="section-label">About Me</div>
            <h2 className="font-grotesk text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
              Building the future,{' '}
              <span className="gradient-text">one line at a time.</span>
            </h2>
            <div className="space-y-5 text-slate-400 leading-relaxed">
              <p>
                I'm <span className="text-white font-semibold">Saim Quadeer</span>, a passionate Software Engineering student
                with a deep interest in turning ideas into impactful digital products. I believe great software is a blend
                of technical precision and thoughtful design.
              </p>
              <p>
                My journey has taken me through core software engineering principles, full-stack web development, and the
                exciting world of <span className="text-blue-400 font-medium">cloud computing with Microsoft Azure</span>.
                I'm certified in Azure Data Fundamentals (DP-900) and continue to explore cloud architectures.
              </p>
              <p>
                I have hands-on knowledge of <span className="text-cyan-400 font-medium">Database Management Systems</span>,
                SQL, and relational data modeling. Beyond academics, I'm actively exploring{' '}
                <span className="text-violet-400 font-medium">AI and machine learning</span> to build intelligent, 
                data-driven applications.
              </p>
              <p>
                When I'm not coding, I'm exploring new frameworks, contributing to projects, or learning about the latest 
                advances in technology. I believe in <em className="text-white">building, learning, and innovating</em> — 
                every single day.
              </p>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-3 gap-4 mt-10">
              {[
                { label: 'Focus Areas', value: '5+' },
                { label: 'Live Projects', value: '1+' },
                { label: 'Azure Cert', value: 'DP-900' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="glass-card p-4 text-center rounded-xl"
                  style={{ border: '1px solid rgba(59,130,246,0.12)' }}
                >
                  <p className="font-grotesk font-bold text-2xl gradient-text">{stat.value}</p>
                  <p className="text-slate-500 text-xs mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Interest cards */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {highlights.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.1 * i + 0.3 }}
                className="glass-card glass-card-hover p-5 rounded-2xl group"
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-4 transition-all duration-300"
                  style={{
                    background: `${item.color}18`,
                    border: `1px solid ${item.color}30`,
                  }}
                >
                  <item.icon size={18} style={{ color: item.color }} />
                </div>
                <h3 className="text-white font-semibold text-sm mb-2 font-grotesk">{item.title}</h3>
                <p className="text-slate-500 text-xs leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
