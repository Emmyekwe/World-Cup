import { Link } from 'react-router-dom'
import type { Team } from '../types/worldcup'

interface TeamCardProps {
  team: Team
}

export default function TeamCard({ team }: TeamCardProps) {
  return (
    <Link
      to={`/teams/${team.id}`}
      className="group flex flex-col items-center rounded-xl border border-wc-border bg-wc-card p-4 transition-all hover:border-wc-green hover:shadow-lg hover:shadow-wc-green/10"
    >
      <img
        src={team.flag}
        alt={`${team.name_en} flag`}
        className="h-12 w-16 rounded object-cover shadow"
        loading="lazy"
      />
      <h3 className="mt-3 text-center text-sm font-semibold text-white group-hover:text-wc-green">
        {team.name_en}
      </h3>
      <p className="mt-1 text-xs text-gray-500">
        Group {team.groups} · {team.fifa_code}
      </p>
    </Link>
  )
}
