import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { GraduationCap, Calendar, MapPin, BookOpen } from 'lucide-react'

const educationData = [
  {
    id: 1,
    degree: '[Your Degree Name]',
    field: 'e.g., Bachelor of Technology in Computer Science',
    institution: '[College / University Name]',
    location: '[City, Country]',
    start: '[Start Year]',
    end: '[Graduation Year]',
    status: 'ongoing',
    gpa: '[Your GPA / CGPA if applicable]',
    coursework: [
      'Software Engineering',
      'Database Management Systems',
      'Cloud Computing',
      'Data Structures & Algorithms',
      'Object-Oriented Programming',
      'Computer Networks',
      'Operating Systems',
      'Artificial Intelligence',
    ],
    color: '#3b82f6',
    icon: '🎓',
  },
]

export default function Education() {
  const [ref, inView] = useInView(0.1)

  return (
    <section
      id="education"
      className="section-padding relative overflow-hidden"
      ref={ref}
      style={{ background: 'linear-gradient(180deg, #0a0d1a 0%, #080b14 100%)' }}
    >
      <div className="glow-orb"
        style={{ width: '350px', height: '350px', background: 'rgba(59,130,246,0.04)', bottom: '10%', left: '-80px' }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <div className="section-label justify-center mb-4">Academic Background</div>
          <h2 className="font-grotesk text-4xl md:text-5xl font-bold text-white mb-4">
            Education &amp; <span className="gradient-text">Coursework</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Formal academic training providing the foundation for my software engineering journey.
          </p>
        </motion.div>

        {/* Education cards */}
        {educationData.map((edu, i) => (
          <motion.div
            key={edu.id}
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: i * 0.15, duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <div
              className="glass-card rounded-3xl p-8 md:p-10 relative overflow-hidden"
              style={{ border: `1px solid ${edu.color}25` }}
            >
              {/* BG */}
              <div className="absolute inset-0 pointer-events-none"
                style={{ background: `radial-gradient(ellipse at top right, ${edu.color}08, transparent 60%)` }}
              />
              <div className="absolute top-0 left-0 right-0 h-0.5"
                style={{ background: `linear-gradient(90deg, ${edu.color}, #8b5cf6, transparent)` }}
              />

              <div className="relative">
                <div className="grid md:grid-cols-3 gap-8">
                  {/* Main info */}
                  <div className="md:col-span-2">
                    <div className="flex items-start gap-4 mb-6">
                      <div
                        className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0"
                        style={{ background: `${edu.color}15`, border: `1px solid ${edu.color}30` }}
                      >
                        {edu.icon}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span
                            className="text-xs font-semibold px-2 py-0.5 rounded-full"
                            style={{
                              background: edu.status === 'ongoing' ? 'rgba(16,185,129,0.15)' : 'rgba(59,130,246,0.15)',
                              color: edu.status === 'ongoing' ? '#10b981' : '#3b82f6',
                              border: `1px solid ${edu.status === 'ongoing' ? 'rgba(16,185,129,0.3)' : 'rgba(59,130,246,0.3)'}`,
                            }}
                          >
                            {edu.status === 'ongoing' ? '● Ongoing' : '✓ Completed'}
                          </span>
                        </div>
                        <h3 className="font-grotesk font-bold text-2xl text-white mb-1">{edu.degree}</h3>
                        <p className="text-blue-400 text-sm font-medium mb-1">{edu.field}</p>
                      </div>
                    </div>

                    {/* Meta info */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                      <div className="flex items-center gap-2 text-slate-400">
                        <GraduationCap size={15} className="text-blue-400" />
                        <span className="text-sm">{edu.institution}</span>
                      </div>
                      <div className="flex items-center gap-2 text-slate-400">
                        <MapPin size={15} className="text-blue-400" />
                        <span className="text-sm">{edu.location}</span>
                      </div>
                      <div className="flex items-center gap-2 text-slate-400">
                        <Calendar size={15} className="text-blue-400" />
                        <span className="text-sm">{edu.start} – {edu.end}</span>
                      </div>
                      <div className="flex items-center gap-2 text-slate-400">
                        <BookOpen size={15} className="text-blue-400" />
                        <span className="text-sm">GPA: {edu.gpa}</span>
                      </div>
                    </div>

                    {/* Edit note */}
                    <div
                      className="p-3 rounded-xl mb-4 text-xs text-amber-400"
                      style={{ background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.15)' }}
                    >
                      📝 Replace the bracketed placeholders above with your actual degree, institution, and GPA details.
                    </div>
                  </div>

                  {/* Coursework */}
                  <div>
                    <h4 className="font-grotesk font-semibold text-white text-sm mb-4 flex items-center gap-2">
                      <BookOpen size={14} className="text-blue-400" />
                      Relevant Coursework
                    </h4>
                    <div className="flex flex-col gap-2">
                      {edu.coursework.map((course) => (
                        <div
                          key={course}
                          className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm"
                          style={{
                            background: `${edu.color}08`,
                            border: `1px solid ${edu.color}18`,
                            color: '#94a3b8',
                          }}
                        >
                          <span
                            className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                            style={{ background: edu.color }}
                          />
                          {course}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
