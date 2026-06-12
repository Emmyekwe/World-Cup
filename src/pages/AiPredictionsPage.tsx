import { useMemo, useState } from 'react'
import AiPredictionCard from '../components/AiPredictionCard'
import ErrorMessage from '../components/ErrorMessage'
import LoadingSpinner from '../components/LoadingSpinner'
import { useAiPredictions } from '../hooks/useAiPredictions'
import { useWorldCup } from '../hooks/useWorldCup'
import {
  formatMatchDate,
  getStageLabel,
  getTeamName,
  isFinished,
  isLive,
} from '../utils/stats'

type FilterType = 'upcoming' | 'all'

export default function AiPredictionsPage() {
  const { games, teamsMap } = useWorldCup()
  const { loading, error, refetch, getPrediction } = useAiPredictions()
  const [filter, setFilter] = useState<FilterType>('upcoming')

  const filtered = useMemo(() => {
    return games.filter((game) => {
      if (game.home_team_id === '0' || game.away_team_id === '0') return false
      if (!getPrediction(game.id)) return false
      if (filter === 'upcoming' && (isFinished(game) || isLive(game))) {
        return false
      }
      return true
    })
  }, [games, filter, getPrediction])

  if (loading) {
    return <LoadingSpinner message="Loading AI predictions from ESPN..." />
  }

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-white">AI Score Predictions</h2>
        <p className="mt-1 max-w-3xl text-gray-400">
          Pre-match score forecasts powered by{' '}
          <a
            href="https://site.api.espn.com/apis/site/v2/sports/soccer/fifa.world/scoreboard"
            target="_blank"
            rel="noreferrer"
            className="text-wc-green hover:underline"
          >
            ESPN Analytics
          </a>{' '}
          (betting odds, win probabilities, and goal lines). When ESPN data is
          unavailable, a form-based model uses group standings instead.
        </p>
      </div>

      {error && (
        <div className="mb-6">
          <ErrorMessage message={error} onRetry={refetch} />
        </div>
      )}

      <div className="mb-6 flex flex-wrap gap-2">
        {(
          [
            { value: 'upcoming', label: 'Upcoming' },
            { value: 'all', label: 'All Available' },
          ] as const
        ).map(({ value, label }) => (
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
          const prediction = getPrediction(game.id)
          if (!prediction) return null

          return (
            <div key={game.id} className="space-y-2">
              <div className="flex items-center justify-between px-1 text-xs text-gray-500">
                <span>
                  {game.type === 'group'
                    ? `Group ${game.group} · MD ${game.matchday}`
                    : getStageLabel(game.type)}
                </span>
                <span>{formatMatchDate(game.local_date)}</span>
              </div>
              <p className="px-1 text-sm text-gray-400">
                {getTeamName(game, 'home', teamsMap)} vs{' '}
                {getTeamName(game, 'away', teamsMap)}
              </p>
              <AiPredictionCard
                game={game}
                teamsMap={teamsMap}
                prediction={prediction}
              />
            </div>
          )
        })}
      </div>

      {filtered.length === 0 && (
        <p className="py-12 text-center text-gray-500">
          No AI predictions available for this filter.
        </p>
      )}
    </div>
  )
}
