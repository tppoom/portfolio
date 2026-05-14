'use client'

const COLOR = '#fb7185'

export default function Contact() {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center px-8 py-16 text-center">
      <p className="font-mono text-xs tracking-widest mb-10 opacity-60" style={{ color: COLOR }}>
        {'// CONTACT.ME'}
      </p>

      <h2 className="text-2xl font-bold text-white mb-2">Thanapoom Polamuangdee</h2>
      <p className="font-mono text-sm mb-10" style={{ color: 'rgba(255,255,255,0.4)' }}>
        Full-Stack Developer · CS Student
      </p>

      <div className="space-y-3 mb-10">
        <a
          href="mailto:thanapoom.polamuangdee@gmail.com"
          className="block font-mono text-base transition-all"
          style={{ color: COLOR, textShadow: `0 0 20px ${COLOR}44` }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.textShadow = `0 0 30px ${COLOR}88`
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.textShadow = `0 0 20px ${COLOR}44`
          }}
        >
          thanapoom.polamuangdee@gmail.com
        </a>
        <p className="font-mono text-sm" style={{ color: 'rgba(255,255,255,0.35)' }}>
          095-589-2490
        </p>
        <p className="font-mono text-xs" style={{ color: 'rgba(255,255,255,0.25)' }}>
          Ladprao, Bangkok
        </p>
      </div>

      {/* Social links — update hrefs when URLs are available */}
      <div className="flex gap-6">
        <a
          href="#"
          className="font-mono text-sm px-4 py-2 rounded border transition-all"
          style={{ borderColor: `${COLOR}44`, color: `${COLOR}bb` }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.background = `${COLOR}11`
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.background = 'transparent'
          }}
        >
          GitHub ↗
        </a>
        <a
          href="#"
          className="font-mono text-sm px-4 py-2 rounded border transition-all"
          style={{ borderColor: `${COLOR}44`, color: `${COLOR}bb` }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.background = `${COLOR}11`
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.background = 'transparent'
          }}
        >
          LinkedIn ↗
        </a>
      </div>
    </div>
  )
}
