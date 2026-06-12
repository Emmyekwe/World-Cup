import { useMemo, useState } from 'react'
import ScorePredictionForm from '../components/ScorePredictionForm'
import StatCard from '../components/StatCard'
import { statIcons } from '../components/icons'
import { usePredictions } from '../hooks/usePredictions'
import { useWorldCup } from '../hooks/useWorldCup'
import { getPredictionStats } from '../utils/predictions'
import {
  formatMatchDate,
  getStageLabel,
  getTeamName,
  isFinished,
  isLive,
} from '../utils/stats'

type FilterType = 'all' | 'upcoming' | 'predicted' | 'finished'

export default function PredictionsPage() {
  const { games, teamsMap } = useWorldCup()
  const { predictions } = usePredictions()
  const [filter, setFilter] = useState<FilterType>('upcoming')

  const stats = useMemo(
    () => getPredictionStats(predictions, games),
    [predictions, games],
  )

  const filtered = useMemo(() => {
    return games.filter((game) => {
      if (game.home_team_id === '0' || game.away_team_id === '0') return false
      const hasPrediction = Boolean(predictions[game.id])
      const finished = isFinished(game)

      if (filter === 'upcoming' && (finished || isLive(game))) return false
      if (filter === 'predicted' && !hasPrediction) return false
      if (filter === 'finished' && !finished) return false
      return true
    })
  }, [games, predictions, filter])

  const filters: { value: FilterType; label: string }[] = [
    { value: 'upcoming', label: 'Upcoming' },
    { value: 'predicted', label: 'My Picks' },
    { value: 'finished', label: 'Graded' },
    { value: 'all', label: 'All Matches' },
  ]

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-white">Score Predictions</h2>
        <p className="mt-1 text-gray-400">
          Predict the score for each match. Exact scores earn 3 points, correct
          results earn 1 point.
        </p>
      </div>

      <section className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
        <StatCard label="Predictions Made" value={stats.total} icon={statIcons.matches} />
        <StatCard label="Exact Scores" value={stats.exact} icon={statIcons.goals} />
        <StatCard label="Correct Results" value={stats.outcome} icon={statIcons.groups} />
        <StatCard label="Total Points" value={stats.points} icon={statIcons.points} />
      </section>

      <div className="mb-6 flex flex-wrap gap-2">
        {filters.map(({ value, label }) => (
          <button
            key={value}
            type="button"
            onClick={() => setFilter(value)}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
              filter === value
                ? 'bg-wc-green text-white'
                : 'bg-wc-card text-gray-300 hover:text-white'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {filtered.map((game) => {
          const home = getTeamName(game, 'home', teamsMap)
          const away = getTeamName(game, 'away', teamsMap)
          const homeTeam = teamsMap.get(game.home_team_id)
          const awayTeam = teamsMap.get(game.away_team_id)

          return (
            <article
              key={game.id}
              className="rounded-xl border border-wc-border bg-wc-card p-5"
            >
              <div className="mb-4 flex items-center justify-between text-xs text-gray-400">
                <span>
                  {game.type === 'group'
                    ? `Group ${game.group} · MD ${game.matchday}`
                    : getStageLabel(game.type)}
                </span>
                <span>{formatMatchDate(game.local_date)}</span>
              </div>

              <div className="mb-4 flex items-center justify-between gap-3">
                <div className="flex flex-1 items-center gap-2">
                  {homeTeam && (
                    <img
                      src={homeTeam.flag}
                      alt=""
                      className="h-7 w-9 rounded object-cover"
                    />
                  )}
                  <span className="text-sm font-medium text-white">{home}</span>
                </div>
                <span className="text-xs text-gray-500">vs</span>
                <div className="flex flex-1 items-center justify-end gap-2">
                  <span className="text-sm font-medium text-white">{away}</span>
                  {awayTeam && (
                    <img
                      src={awayTeam.flag}
                      alt=""
                      className="h-7 w-9 rounded object-cover"
                    />
                  )}
                </div>
              </div>

              <ScorePredictionForm game={game} teamsMap={teamsMap} />
            </article>
          )
        })}
      </div>

      {filtered.length === 0 && (
        <p className="py-12 text-center text-gray-500">
          No matches match this filter.
        </p>
      )}
    </div>
  )
}
