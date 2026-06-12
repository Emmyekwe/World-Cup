import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { EmptyGoalsIcon } from '../components/icons'
import { useWorldCup } from '../hooks/useWorldCup'

export default function PlayersPage() {
  const { playerStats } = useWorldCup()
  const [search, setSearch] = useState('')

  const filtered = useMemo(() => {
    if (!search) return playerStats
    const q = search.toLowerCase()
    return playerStats.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.teamName.toLowerCase().includes(q),
    )
  }, [playerStats, search])

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-white">Goal Scorers</h2>
        <p className="mt-1 text-gray-400">
          Player statistics derived from match goal scorers. Updated as results
          come in from the tournament.
        </p>
      </div>

      <input
        type="search"
        placeholder="Search players or teams..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="mb-6 w-full max-w-md rounded-lg border border-wc-border bg-wc-card px-4 py-2 text-white placeholder-gray-500 outline-none focus:border-wc-green"
      />

      {filtered.length > 0 ? (
        <div className="overflow-hidden rounded-xl border border-wc-border bg-wc-card">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-wc-border text-left text-xs text-gray-400">
                <th className="px-4 py-3">#</th>
                <th className="px-4 py-3">Player</th>
                <th className="px-4 py-3">Team</th>
                <th className="px-4 py-3 text-center">Goals</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((player, index) => (
                <tr
                  key={`${player.teamId}-${player.name}`}
                  className="border-b border-wc-border/50 hover:bg-wc-dark/50"
                >
                  <td className="px-4 py-3 font-bold text-wc-gold">
                    {index + 1}
                  </td>
                  <td className="px-4 py-3 font-semibold text-white">
                    {player.name}
                  </td>
                  <td className="px-4 py-3">
                    <Link
                      to={`/teams/${player.teamId}`}
                      className="flex items-center gap-2 hover:text-wc-green"
                    >
                      {player.teamFlag && (
                        <img
                          src={player.teamFlag}
                          alt=""
                          className="h-5 w-7 rounded object-cover"
                        />
                      )}
                      {player.teamName}
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-center text-lg font-bold text-white">
                    {player.goals}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="rounded-xl border border-wc-border bg-wc-card p-12 text-center">
          <EmptyGoalsIcon />
          <p className="mt-4 text-gray-400">
            {playerStats.length === 0
              ? 'No goals recorded yet. Check back once matches are played.'
              : 'No players match your search.'}
          </p>
        </div>
      )}
    </div>
  )
}
