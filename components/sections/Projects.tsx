'use client'
import Tag from '@/components/ui/Tag'

const COLOR = '#4ade80'

const projects = [
  {
    id: '01',
    name: 'Web-Based POS System',
    subtitle: 'Next.js & MongoDB',
    role: 'Full Stack Developer',
    period: 'May 2024 – Dec 2024',
    description: 'Robust and responsive full-stack POS with real-time order tracking and dynamic menu management.',
    tags: ['Next.js', 'MongoDB', 'React'],
  },
  {
    id: '02',
    name: 'University Petition Submission System',
    subtitle: 'Node.js & Spring Boot',
    role: 'Full Stack Developer',
    period: 'Aug 2024 – Nov 2024',
    description: 'Web-based petition system using MVC architecture with Node.js/Express frontend and Spring Boot RESTful API backend.',
    tags: ['Node.js', 'Spring Boot', 'MSSQL'],
  },
  {
    id: '03',
    name: 'Online Rental Platform',
    subtitle: 'Database Design & Optimization',
    role: 'Database Designer',
    period: 'Feb 2025 – May 2025',
    description: '3NF relational schema (13 core tables) with comprehensive ER diagrams and strategic indexing for data integrity.',
    tags: ['SQL', 'Database Design', 'PostgreSQL'],
  },
  {
    id: '04',
    name: 'Alumni Association Website',
    subtitle: 'Full-Stack Development',
    role: 'Full Stack Developer',
    period: 'Jan 2025 – Apr 2025',
    description: 'End-to-end development of the association\'s official website — responsive, maintainable content management platform.',
    tags: ['Full Stack', 'Freelance', 'CMS'],
  },
  {
    id: '05',
    name: 'AI-Powered Product Recommendation Chatbot',
    subtitle: 'RAG & Vector Search',
    role: 'Vector Search Developer',
    period: 'Aug 2025 – Nov 2025',
    description: 'Milvus-based vector search and RAG chatbot on AWS EC2, enabling semantic retrieval with E5 embeddings.',
    tags: ['Python', 'AWS', 'Milvus', 'RAG'],
  },
  {
    id: '06',
    name: 'Shared Todo & Reminder Mobile App',
    subtitle: 'Flutter & ASP.NET Core',
    role: 'Full Stack Developer',
    period: 'Nov 2025 – Dec 2025',
    description: 'Collaborative todo and reminder app with secure authentication, shared workflows, and scheduled reminders.',
    tags: ['Flutter', 'ASP.NET Core', 'Mobile'],
  },
]

export default function Projects() {
  return (
    <div className="min-h-screen flex flex-col justify-center px-8 py-16 max-w-5xl mx-auto w-full">
      <p className="font-mono text-xs tracking-widest mb-10 opacity-60" style={{ color: COLOR }}>
        {'// PROJECTS/'}
      </p>

      <h2 className="text-2xl font-bold text-white mb-8">Projects</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {projects.map((p) => (
          <div
            key={p.id}
            className="rounded-lg p-5 border flex flex-col gap-3 transition-all duration-200 hover:-translate-y-1"
            style={{
              borderColor: `${COLOR}22`,
              background: `${COLOR}06`,
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget
              el.style.borderColor = `${COLOR}55`
              el.style.boxShadow = `0 0 20px ${COLOR}18`
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget
              el.style.borderColor = `${COLOR}22`
              el.style.boxShadow = 'none'
            }}
          >
            <div className="font-mono text-xs" style={{ color: `${COLOR}77` }}>{p.id}</div>
            <div>
              <h3 className="text-white font-semibold text-sm leading-tight mb-0.5">{p.name}</h3>
              <p className="font-mono text-xs" style={{ color: `${COLOR}88` }}>{p.subtitle}</p>
            </div>
            <p className="text-xs leading-relaxed flex-1" style={{ color: 'rgba(255,255,255,0.5)' }}>
              {p.description}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {p.tags.map((t) => (
                <Tag key={t} color={COLOR}>{t}</Tag>
              ))}
            </div>
            <div className="font-mono text-xs" style={{ color: 'rgba(255,255,255,0.25)' }}>
              {p.period}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
