import Tag from '@/components/ui/Tag'

const COLOR = '#fbbf24'

const skillCategories = [
  {
    label: 'Programming Languages',
    color: '#f472b6',
    skills: ['JavaScript', 'TypeScript', 'SQL', 'Python', 'Java', 'C#', 'C', 'C++'],
  },
  {
    label: 'Software & Backend Development',
    color: '#a855f7',
    skills: ['Node.js', 'Express.js', 'Spring Boot', 'ASP.NET Core'],
  },
  {
    label: 'Frontend & Mobile Development',
    color: '#38bdf8',
    skills: ['React', 'Next.js', 'Flutter'],
  },
  {
    label: 'Databases',
    color: '#4ade80',
    skills: ['PostgreSQL', 'MySQL', 'MSSQL', 'MongoDB'],
  },
  {
    label: 'Cloud & Development Tools',
    color: '#fbbf24',
    skills: ['AWS (EC2, S3, RDS)', 'Docker', 'Git', 'Figma'],
  },
]

export default function Skills() {
  return (
    <div className="min-h-screen flex flex-col justify-center px-8 py-16 max-w-4xl mx-auto w-full">
      <p className="font-mono text-xs tracking-widest mb-10 opacity-60" style={{ color: COLOR }}>
        {'// SKILLS.SH'}
      </p>

      <h2 className="text-2xl font-bold text-white mb-8">Skills</h2>

      <div className="space-y-6">
        {skillCategories.map((cat) => (
          <div key={cat.label}>
            <p
              className="font-mono text-xs tracking-wider mb-3 uppercase"
              style={{ color: `${cat.color}88` }}
            >
              {cat.label}
            </p>
            <div className="flex flex-wrap gap-2">
              {cat.skills.map((skill) => (
                <Tag key={skill} color={cat.color}>{skill}</Tag>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
