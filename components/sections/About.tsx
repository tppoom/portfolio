import Image from 'next/image'
import Tag from '@/components/ui/Tag'

const COLOR = '#f472b6'

export default function About() {
  return (
    <div className="min-h-screen flex flex-col justify-center px-8 py-16 max-w-4xl mx-auto w-full">
      <p className="font-mono text-xs tracking-widest mb-8 opacity-60" style={{ color: COLOR }}>
        {'// ABOUT'}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Photo */}
        <div className="flex justify-center md:justify-start">
          <div
            className="relative w-56 h-56 rounded-lg overflow-hidden"
            style={{ boxShadow: `0 0 0 1px ${COLOR}44, 0 0 30px ${COLOR}22` }}
          >
            <Image
              src="/tp.jpg"
              alt="Thanapoom Polamuangdee"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>

        {/* Info */}
        <div>
          <h1 className="text-3xl font-bold text-white mb-1">Thanapoom Polamuangdee</h1>
          <p className="font-mono text-sm mb-4" style={{ color: COLOR }}>
            Full-Stack Developer · CS Student
          </p>
          <p className="text-sm leading-relaxed mb-6" style={{ color: 'rgba(255,255,255,0.6)' }}>
            Computer Science student at Thammasat University with a strong foundation in software
            development and full-stack web engineering. Experienced in building scalable backend
            services, RESTful APIs, and production-ready web applications with cloud deployment.
          </p>

          {/* Stat chips */}
          <div className="flex flex-wrap gap-2 mb-6">
            <Tag color={COLOR}>GPA 3.94</Tag>
            <Tag color={COLOR}>TOEIC 800</Tag>
            <Tag color={COLOR}>Graduating Dec 2026</Tag>
          </div>

          {/* University badge */}
          <div
            className="inline-flex items-center gap-2 px-3 py-2 rounded border font-mono text-xs"
            style={{ borderColor: `${COLOR}33`, color: 'rgba(255,255,255,0.5)' }}
          >
            <span style={{ color: COLOR }}>◆</span>
            Thammasat University (Rangsit Campus)
          </div>

          {/* Contact info */}
          <div className="mt-4 font-mono text-xs space-y-1" style={{ color: 'rgba(255,255,255,0.35)' }}>
            <div>thanapoom.polamuangdee@gmail.com</div>
            <div>095-589-2490 · Ladprao, Bangkok</div>
          </div>
        </div>
      </div>
    </div>
  )
}
