import type { AiPrediction } from '../types/aiPrediction'
import type { Game } from '../types/worldcup'
import type { Team } from '../types/worldcup'
import { getSourceLabel } from '../utils/aiPredictions'
import { getTeamName } from '../utils/stats'

interface AiPredictionCardProps {
  game: Game
  teamsMap: Map<string, Team>
  prediction: AiPrediction
}

export default function AiPredictionCard({
  game,
  teamsMap,
  prediction,
}: AiPredictionCardProps) {
  const home = getTeamName(game, 'home', teamsMap)
  const away = getTeamName(game, 'away', teamsMap)
  const homeTeam = teamsMap.get(game.home_team_id)
  const awayTeam = teamsMap.get(game.away_team_id)

  return (
    <article className="rounded-xl border border-wc-border bg-wc-card p-5">
      <div className="mb-4 flex items-center justify-between gap-2">
        <span className="rounded-full border border-wc-green/30 bg-wc-green/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-wc-green">
          AI Prediction
        </span>
        <span className="text-[10px] text-gray-500">
          {getSourceLabel(prediction.source)}
        </span>
      </div>

      <div className="mb-4 flex items-center justify-between gap-3">
        <div className="flex flex-1 items-center gap-2">
          {homeTeam && (
            <img src={homeTeam.flag} alt="" className="h-7 w-9 rounded object-cover" />
          )}
          <span className="text-sm font-medium text-white">{home}</span>
        </div>
        <div className="rounded-lg bg-wc-dark px-4 py-2 text-xl font-bold text-wc-gold">
          {prediction.predictedHome} - {prediction.predictedAway}
        </div>
        <div className="flex flex-1 items-center justify-end gap-2">
          <span className="text-sm font-medium text-white">{away}</span>
          {awayTeam && (
            <img src={awayTeam.flag} alt="" className="h-7 w-9 rounded object-cover" />
          )}
        </div>
      </div>

      <p className="mb-4 text-center text-sm text-gray-300">{prediction.advice}</p>

      <div className="grid grid-cols-3 gap-2 text-center text-xs">
        <div className="rounded-lg bg-wc-dark/70 p-2">
          <p className="text-gray-500">Home</p>
          <p className="mt-1 font-bold text-white">{prediction.homeWinPct}%</p>
        </div>
        <div className="rounded-lg bg-wc-dark/70 p-2">
          <p className="text-gray-500">Draw</p>
          <p className="mt-1 font-bold text-white">{prediction.drawPct}%</p>
        </div>
        <div className="rounded-lg bg-wc-dark/70 p-2">
          <p className="text-gray-500">Away</p>
          <p className="mt-1 font-bold text-white">{prediction.awayWinPct}%</p>
        </div>
      </div>

      <div className="mt-4">
        <div className="mb-1 flex justify-between text-[10px] text-gray-500">
          <span>Confidence</span>
          <span>{prediction.confidence}%</span>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-wc-dark">
          <div
            className="h-full rounded-full bg-wc-green transition-all"
            style={{ width: `${prediction.confidence}%` }}
          />
        </div>
      </div>

      {prediction.overUnder !== null && (
        <p className="mt-3 text-center text-xs text-gray-500">
          Expected total goals: {prediction.overUnder}
        </p>
      )}
    </article>
  )
}
