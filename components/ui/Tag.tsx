interface TagProps {
  children: React.ReactNode
  color?: string   // hex color for border + text tint
  className?: string
}

export default function Tag({ children, color = '#a855f7', className = '' }: TagProps) {
  return (
    <span
      className={`inline-block px-2 py-0.5 rounded text-xs font-mono border ${className}`}
      style={{ borderColor: `${color}55`, color: `${color}cc`, background: `${color}11` }}
    >
      {children}
    </span>
  )
}
