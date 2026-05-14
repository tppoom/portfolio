import Tag from '@/components/ui/Tag'

const COLOR = '#a855f7'

const experiences = [
  {
    title: 'Alumni Association Website (Full-Stack Development)',
    role: 'Full Stack Developer',
    type: 'Freelance',
    period: 'Jan 2025 – Apr 2025',
    bullets: [
      'Managed the complete, end-to-end development of the association\'s official website, delivering a responsive and maintainable content management platform.',
    ],
    tags: ['Full Stack', 'Freelance'],
  },
]

export default function Experience() {
  return (
    <div className="min-h-screen flex flex-col justify-center px-8 py-16 max-w-4xl mx-auto w-full">
      <p className="font-mono text-xs tracking-widest mb-10 opacity-60" style={{ color: COLOR }}>
        {'// WORK.LOG'}
      </p>

      <h2 className="text-2xl font-bold text-white mb-10">Experience</h2>

      <div className="relative">
        {/* Timeline line */}
        <div
          className="absolute left-0 top-0 bottom-0 w-px"
          style={{ background: `linear-gradient(180deg, ${COLOR}, ${COLOR}22)` }}
        />

        <div className="space-y-10 pl-8">
          {experiences.map((exp, i) => (
            <div key={i} className="relative">
              {/* Timeline dot */}
              <div
                className="absolute -left-10 top-1 w-3 h-3 rounded-full border-2"
                style={{
                  borderColor: COLOR,
                  background: '#06030c',
                  boxShadow: `0 0 8px ${COLOR}88`,
                }}
              />

              <div className="flex flex-wrap items-center gap-2 mb-1">
                <Tag color={COLOR}>{exp.role}</Tag>
                <Tag color="rgba(255,255,255,0.3)">{exp.type}</Tag>
              </div>

              <h3 className="text-white font-semibold mb-1">{exp.title}</h3>

              <p className="font-mono text-xs mb-3" style={{ color: `${COLOR}99` }}>
                {exp.period}
              </p>

              <ul className="space-y-1">
                {exp.bullets.map((b, j) => (
                  <li key={j} className="text-sm flex gap-2" style={{ color: 'rgba(255,255,255,0.55)' }}>
                    <span style={{ color: COLOR }}>▸</span>
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
