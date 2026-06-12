import { useMemo, useState } from 'react'
import MatchCard from '../components/MatchCard'
import { useWorldCup } from '../hooks/useWorldCup'
import { getStageLabel, isFinished, isLive } from '../utils/stats'

type FilterType = 'all' | 'live' | 'finished' | 'upcoming'

export default function MatchesPage() {
  const { games, teamsMap } = useWorldCup()
  const [filter, setFilter] = useState<FilterType>('all')
  const [stageFilter, setStageFilter] = useState('')
  const [groupFilter, setGroupFilter] = useState('')

  const stages = useMemo(
    () => [...new Set(games.map((g) => g.type))],
    [games],
  )

  const filtered = useMemo(() => {
    return games.filter((game) => {
      if (filter === 'live' && !isLive(game)) return false
      if (filter === 'finished' && !isFinished(game)) return false
      if (filter === 'upcoming' && (isFinished(game) || isLive(game)))
        return false
      if (stageFilter && game.type !== stageFilter) return false
      if (groupFilter && game.group !== groupFilter) return false
      return true
    })
  }, [games, filter, stageFilter, groupFilter])

  const filters: { value: FilterType; label: string }[] = [
    { value: 'all', label: 'All' },
    { value: 'live', label: 'Live' },
    { value: 'finished', label: 'Results' },
    { value: 'upcoming', label: 'Upcoming' },
  ]

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-white">Matches</h2>
        <p className="mt-1 text-gray-400">
          Full schedule and results for all 104 tournament matches.
        </p>
      </div>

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

      <div className="mb-6 flex flex-col gap-4 sm:flex-row">
        <select
          value={stageFilter}
          onChange={(e) => setStageFilter(e.target.value)}
          className="rounded-lg border border-wc-border bg-wc-card px-4 py-2 text-white outline-none focus:border-wc-green"
        >
          <option value="">All Stages</option>
          {stages.map((stage) => (
            <option key={stage} value={stage}>
              {getStageLabel(stage)}
            </option>
          ))}
        </select>
        <select
          value={groupFilter}
          onChange={(e) => setGroupFilter(e.target.value)}
          className="rounded-lg border border-wc-border bg-wc-card px-4 py-2 text-white outline-none focus:border-wc-green"
        >
          <option value="">All Groups</option>
          {['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L'].map(
            (g) => (
              <option key={g} value={g}>
                Group {g}
              </option>
            ),
          )}
        </select>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {filtered.map((game) => (
          <MatchCard key={game.id} game={game} teamsMap={teamsMap} />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="py-12 text-center text-gray-500">
          No matches match your filters.
        </p>
      )}
    </div>
  )
}
