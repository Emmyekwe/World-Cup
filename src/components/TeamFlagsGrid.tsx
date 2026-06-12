import { Link } from 'react-router-dom'
import type { Team } from '../types/worldcup'

interface TeamFlagsGridProps {
  teams: Team[]
}

export default function TeamFlagsGrid({ teams }: TeamFlagsGridProps) {
  const sorted = [...teams].sort((a, b) => a.name_en.localeCompare(b.name_en))

  return (
    <div className="relative z-10">
      <div className="mb-6 text-center">
        <p className="text-sm font-medium uppercase tracking-wider text-wc-green">
          FIFA World Cup 2026
        </p>
        <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
          {teams.length} Participating Nations
        </h2>
        <p className="mt-2 text-sm text-gray-400">
          USA · Mexico · Canada
        </p>
      </div>

      <div className="grid grid-cols-6 gap-2 sm:grid-cols-8 sm:gap-3 md:grid-cols-10 lg:grid-cols-12">
        {sorted.map((team) => (
          <Link
            key={team.id}
            to={`/teams/${team.id}`}
            title={`${team.name_en} · Group ${team.groups}`}
            className="group flex flex-col items-center gap-1.5 rounded-lg border border-transparent p-1.5 transition-all hover:border-wc-green/40 hover:bg-wc-dark/60 sm:p-2"
          >
            <img
              src={team.flag}
              alt={`${team.name_en} flag`}
              className="h-7 w-10 rounded object-cover shadow-md transition-transform group-hover:scale-110 sm:h-8 sm:w-11"
              loading="lazy"
            />
            <span className="hidden max-w-full truncate text-[10px] text-gray-400 group-hover:text-wc-green sm:block">
              {team.fifa_code}
            </span>
          </Link>
        ))}
      </div>
    </div>
  )
}
