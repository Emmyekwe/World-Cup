import { Link, useParams } from 'react-router-dom'
import MatchCard from '../components/MatchCard'
import StatCard from '../components/StatCard'
import { statIcons } from '../components/icons'
import { useWorldCup } from '../hooks/useWorldCup'
import { getTeamGames, isFinished } from '../utils/stats'

export default function TeamDetailPage() {
  const { teamId } = useParams<{ teamId: string }>()
  const { teams, teamStats, games, teamsMap, groups } = useWorldCup()

  const team = teams.find((t) => t.id === teamId)
  const stats = teamStats.find((s) => s.team.id === teamId)
  const teamGames = teamId ? getTeamGames(teamId, games) : []
  const group = groups.find((g) => g.name === team?.groups)

  if (!team) {
    return (
      <div className="py-12 text-center">
        <p className="text-gray-400">Team not found.</p>
        <Link to="/teams" className="mt-4 inline-block text-wc-green hover:underline">
          ← Back to teams
        </Link>
      </div>
    )
  }

  const played = teamGames.filter(isFinished)
  const upcoming = teamGames.filter((g) => !isFinished(g))
  const standing = group?.teams.find((t) => t.team_id === team.id)

  return (
    <div className="space-y-8">
      <Link to="/teams" className="text-sm text-wc-green hover:underline">
        ← All teams
      </Link>

      <div className="flex flex-col items-center gap-4 rounded-2xl border border-wc-border bg-wc-card p-8 sm:flex-row sm:items-start">
        <img
          src={team.flag}
          alt={`${team.name_en} flag`}
          className="h-24 w-32 rounded-lg object-cover shadow-lg"
        />
        <div className="text-center sm:text-left">
          <h2 className="text-3xl font-bold text-white">{team.name_en}</h2>
          <p className="mt-1 text-gray-400">
            Group {team.groups} · FIFA Code: {team.fifa_code}
          </p>
          {standing && (
            <p className="mt-2 text-lg font-semibold text-wc-gold">
              {standing.pts} points · GD {standing.gd}
            </p>
          )}
        </div>
      </div>

      {stats && (
        <section className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-6">
          <StatCard
            label="Played"
            value={
              parseInt(stats.w, 10) +
              parseInt(stats.d, 10) +
              parseInt(stats.l, 10) || played.length
            }
          />
          <StatCard label="Wins" value={stats.w} />
          <StatCard label="Draws" value={stats.d} />
          <StatCard label="Losses" value={stats.l} />
          <StatCard label="Goals For" value={stats.gf} />
          <StatCard label="Goals Against" value={stats.ga} />
          <StatCard label="Clean Sheets" value={stats.cleanSheets} />
          <StatCard label="Points" value={stats.pts} icon={statIcons.points} />
        </section>
      )}

      {stats && stats.topScorers.length > 0 && (
        <section>
          <h3 className="mb-4 text-xl font-bold text-white">Goal Scorers</h3>
          <div className="overflow-hidden rounded-xl border border-wc-border bg-wc-card">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-wc-border text-left text-xs text-gray-400">
                  <th className="px-4 py-3">Player</th>
                  <th className="px-4 py-3 text-center">Goals</th>
                </tr>
              </thead>
              <tbody>
                {stats.topScorers.map((scorer) => (
                  <tr
                    key={scorer.name}
                    className="border-b border-wc-border/50"
                  >
                    <td className="px-4 py-3 font-medium text-white">
                      {scorer.name}
                    </td>
                    <td className="px-4 py-3 text-center font-bold text-wc-gold">
                      {scorer.goals}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      <section>
        <h3 className="mb-4 text-xl font-bold text-white">Results</h3>
        <div className="space-y-3">
          {played.length > 0 ? (
            played.map((game) => (
              <MatchCard key={game.id} game={game} teamsMap={teamsMap} compact />
            ))
          ) : (
            <p className="text-gray-500">No completed matches yet.</p>
          )}
        </div>
      </section>

      {upcoming.length > 0 && (
        <section>
          <h3 className="mb-4 text-xl font-bold text-white">Fixtures</h3>
          <div className="space-y-3">
            {upcoming.map((game) => (
              <MatchCard key={game.id} game={game} teamsMap={teamsMap} compact />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
