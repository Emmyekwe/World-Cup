import { useRef, useState, type ReactNode } from 'react'

interface StatCardProps {
  label: string
  value: string | number
  icon?: ReactNode
}

export default function StatCard({ label, value, icon }: StatCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [transform, setTransform] = useState('')

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current
    if (!card) return
    const rect = card.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    setTransform(
      `perspective(600px) rotateY(${x * 12}deg) rotateX(${-y * 12}deg) scale(1.02)`,
    )
  }

  const handleLeave = () => setTransform('')

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ transform, transition: transform ? 'none' : 'transform 0.4s ease' }}
      className="rounded-xl border border-wc-border bg-wc-card/80 p-5 backdrop-blur-sm"
    >
      <div className="flex items-center gap-2">
        {icon}
        <p className="text-sm text-gray-400">{label}</p>
      </div>
      <p className="mt-2 text-3xl font-bold text-white">{value}</p>
    </div>
  )
}
