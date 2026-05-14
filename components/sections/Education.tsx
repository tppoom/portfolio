import Tag from '@/components/ui/Tag'

const COLOR = '#38bdf8'

const coursework = [
  'Data Structures',
  'Design and Analysis of Algorithms',
  'Object-Oriented Concepts',
  'Programming Languages and Paradigms',
  'Database Systems',
  'Software Engineering',
  'Computer Systems and Organization',
  'Net-Centric Computing',
]

export default function Education() {
  return (
    <div className="min-h-screen flex flex-col justify-center px-8 py-16 max-w-4xl mx-auto w-full">
      <p className="font-mono text-xs tracking-widest mb-10 opacity-60" style={{ color: COLOR }}>
        {'// SCHOOL.DB'}
      </p>

      <h2 className="text-2xl font-bold text-white mb-8">Education</h2>

      {/* University card */}
      <div
        className="rounded-lg p-6 mb-8 border"
        style={{ borderColor: `${COLOR}33`, background: `${COLOR}08` }}
      >
        <div className="flex flex-wrap justify-between items-start gap-4 mb-4">
          <div>
            <h3 className="text-white font-bold text-lg">Thammasat University</h3>
            <p className="text-sm" style={{ color: 'rgba(255,255,255,0.5)' }}>Rangsit Campus</p>
          </div>
          <div className="text-right">
            <div
              className="text-3xl font-bold font-mono"
              style={{ color: COLOR, textShadow: `0 0 20px ${COLOR}88` }}
            >
              3.94
            </div>
            <div className="text-xs font-mono" style={{ color: 'rgba(255,255,255,0.4)' }}>GPA</div>
          </div>
        </div>

        <p className="text-sm mb-2" style={{ color: 'rgba(255,255,255,0.6)' }}>
          Bachelor of Science (Computer Science)
        </p>

        <p className="font-mono text-xs" style={{ color: `${COLOR}88` }}>
          Expected Graduation: Dec 2026
        </p>

        <div className="mt-4 pt-4 border-t flex items-center gap-2" style={{ borderColor: `${COLOR}22` }}>
          <Tag color={COLOR}>TOEIC 800</Tag>
          <span className="text-xs font-mono" style={{ color: 'rgba(255,255,255,0.3)' }}>Issued 2025</span>
        </div>
      </div>

      {/* Coursework */}
      <div>
        <p className="font-mono text-xs tracking-widest mb-4" style={{ color: `${COLOR}66` }}>
          RELEVANT COURSEWORK
        </p>
        <div className="flex flex-wrap gap-2">
          {coursework.map((course) => (
            <Tag key={course} color={COLOR}>{course}</Tag>
          ))}
        </div>
      </div>
    </div>
  )
}
