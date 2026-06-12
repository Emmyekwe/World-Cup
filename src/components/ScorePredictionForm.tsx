import { useEffect, useState } from 'react'
import type { Game } from '../types/worldcup'
import { usePredictions } from '../hooks/usePredictions'
import {
  evaluatePrediction,
  getPredictionLabel,
} from '../utils/predictions'
import { getTeamName, isFinished, isLive } from '../utils/stats'
import type { Team } from '../types/worldcup'

interface ScorePredictionProps {
  game: Game
  teamsMap: Map<string, Team>
  compact?: boolean
}

const accuracyStyles = {
  exact: 'border-wc-gold/50 bg-wc-gold/10 text-wc-gold',
  outcome: 'border-wc-green/50 bg-wc-green/10 text-wc-green',
  wrong: 'border-red-500/40 bg-red-500/10 text-red-300',
  pending: 'border-wc-border bg-wc-dark/50 text-gray-400',
}

export default function ScorePredictionForm({
  game,
  teamsMap,
  compact = false,
}: ScorePredictionProps) {
  const { getPrediction, savePrediction, clearPrediction } = usePredictions()
  const stored = getPrediction(game.id)
  const [homeScore, setHomeScore] = useState(stored?.homeScore ?? '')
  const [awayScore, setAwayScore] = useState(stored?.awayScore ?? '')
  const [saved, setSaved] = useState(false)

  const finished = isFinished(game)
  const live = isLive(game)
  const canEdit = !finished && !live && game.home_team_id !== '0' && game.away_team_id !== '0'
  const accuracy = evaluatePrediction(stored, game)
  const home = getTeamName(game, 'home', teamsMap)
  const away = getTeamName(game, 'away', teamsMap)

  useEffect(() => {
    setHomeScore(stored?.homeScore ?? '')
    setAwayScore(stored?.awayScore ?? '')
  }, [stored])

  const handleSave = () => {
    if (homeScore === '' || awayScore === '') return
    const homeVal = Math.max(0, Math.min(99, Number(homeScore)))
    const awayVal = Math.max(0, Math.min(99, Number(awayScore)))
    savePrediction(game.id, homeVal, awayVal)
    setHomeScore(homeVal)
    setAwayScore(awayVal)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  if (game.home_team_id === '0' || game.away_team_id === '0') {
    return null
  }

  return (
    <div
      className={`rounded-lg border border-wc-border bg-wc-dark/40 ${
        compact ? 'p-3' : 'p-4'
      }`}
    >
      <div className="mb-3 flex items-center justify-between gap-2">
        <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
          Your Prediction
        </p>
        {stored && (
          <span
            className={`rounded-full border px-2 py-0.5 text-[10px] font-medium ${accuracyStyles[accuracy]}`}
          >
            {getPredictionLabel(accuracy)}
          </span>
        )}
      </div>

      <div className="flex items-center justify-center gap-2 sm:gap-3">
        <div className="flex flex-col items-center gap-1">
          {!compact && (
            <span className="max-w-[80px] truncate text-[10px] text-gray-500">
              {home}
            </span>
          )}
          <input
            type="number"
            min={0}
            max={99}
            value={homeScore}
            disabled={!canEdit}
            onChange={(e) => setHomeScore(e.target.value === '' ? '' : Number(e.target.value))}
            className="w-12 rounded-lg border border-wc-border bg-wc-card px-2 py-1.5 text-center text-sm font-bold text-white outline-none focus:border-wc-green disabled:opacity-60 sm:w-14"
            aria-label={`Predicted score for ${home}`}
          />
        </div>

        <span className="text-sm font-medium text-gray-500">-</span>

        <div className="flex flex-col items-center gap-1">
          {!compact && (
            <span className="max-w-[80px] truncate text-[10px] text-gray-500">
              {away}
            </span>
          )}
          <input
            type="number"
            min={0}
            max={99}
            value={awayScore}
            disabled={!canEdit}
            onChange={(e) => setAwayScore(e.target.value === '' ? '' : Number(e.target.value))}
            className="w-12 rounded-lg border border-wc-border bg-wc-card px-2 py-1.5 text-center text-sm font-bold text-white outline-none focus:border-wc-green disabled:opacity-60 sm:w-14"
            aria-label={`Predicted score for ${away}`}
          />
        </div>
      </div>

      {canEdit && (
        <div className="mt-3 flex items-center justify-center gap-2">
          <button
            type="button"
            onClick={handleSave}
            disabled={homeScore === '' || awayScore === ''}
            className="rounded-lg bg-wc-green px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-wc-green/90 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {saved ? 'Saved!' : 'Save Prediction'}
          </button>
          {stored && (
            <button
              type="button"
              onClick={() => {
                clearPrediction(game.id)
                setHomeScore('')
                setAwayScore('')
              }}
              className="rounded-lg border border-wc-border px-3 py-1.5 text-xs text-gray-400 transition-colors hover:text-white"
            >
              Clear
            </button>
          )}
        </div>
      )}

      {finished && stored && (
        <p className="mt-2 text-center text-xs text-gray-500">
          Your pick: {stored.homeScore} - {stored.awayScore} · Final:{' '}
          {game.home_score} - {game.away_score}
        </p>
      )}

      {live && stored && (
        <p className="mt-2 text-center text-xs text-wc-green">
          Live · Your prediction: {stored.homeScore} - {stored.awayScore}
        </p>
      )}
    </div>
  )
}
