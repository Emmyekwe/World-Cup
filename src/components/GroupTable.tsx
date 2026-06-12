import type { Group } from '../types/worldcup'
import type { Team } from '../types/worldcup'
import { Link } from 'react-router-dom'

interface GroupTableProps {
  group: Group
  teamsMap: Map<string, Team>
}

export default function GroupTable({ group, teamsMap }: GroupTableProps) {
  const sorted = [...group.teams].sort(
    (a, b) =>
      parseInt(b.pts, 10) - parseInt(a.pts, 10) ||
      parseInt(b.gd, 10) - parseInt(a.gd, 10) ||
      parseInt(b.gf, 10) - parseInt(a.gf, 10),
  )

  return (
    <div className="overflow-hidden rounded-xl border border-wc-border bg-wc-card">
      <div className="border-b border-wc-border bg-wc-dark px-4 py-3">
        <h3 className="font-bold text-wc-gold">Group {group.name}</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-wc-border text-left text-xs text-gray-400">
              <th className="px-4 py-2">Team</th>
              <th className="px-2 py-2 text-center">MP</th>
              <th className="px-2 py-2 text-center">W</th>
              <th className="px-2 py-2 text-center">D</th>
              <th className="px-2 py-2 text-center">L</th>
              <th className="px-2 py-2 text-center">GF</th>
              <th className="px-2 py-2 text-center">GA</th>
              <th className="px-2 py-2 text-center">GD</th>
              <th className="px-4 py-2 text-center font-bold">Pts</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((row, index) => {
              const team = teamsMap.get(row.team_id)
              return (
                <tr
                  key={row.team_id}
                  className={`border-b border-wc-border/50 ${
                    index < 2 ? 'bg-wc-green/5' : ''
                  }`}
                >
                  <td className="px-4 py-2">
                    {team ? (
                      <Link
                        to={`/teams/${team.id}`}
                        className="flex items-center gap-2 hover:text-wc-green"
                      >
                        <img
                          src={team.flag}
                          alt=""
                          className="h-5 w-7 rounded object-cover"
                        />
                        <span className="font-medium text-white">
                          {team.name_en}
                        </span>
                      </Link>
                    ) : (
                      <span className="text-gray-400">Team {row.team_id}</span>
                    )}
                  </td>
                  <td className="px-2 py-2 text-center text-gray-300">
                    {row.mp}
                  </td>
                  <td className="px-2 py-2 text-center text-gray-300">
                    {row.w}
                  </td>
                  <td className="px-2 py-2 text-center text-gray-300">
                    {row.d}
                  </td>
                  <td className="px-2 py-2 text-center text-gray-300">
                    {row.l}
                  </td>
                  <td className="px-2 py-2 text-center text-gray-300">
                    {row.gf}
                  </td>
                  <td className="px-2 py-2 text-center text-gray-300">
                    {row.ga}
                  </td>
                  <td className="px-2 py-2 text-center text-gray-300">
                    {row.gd}
                  </td>
                  <td className="px-4 py-2 text-center font-bold text-wc-gold">
                    {row.pts}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
