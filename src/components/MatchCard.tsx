import { Link } from 'react-router-dom'
import { GoalMarkerIcon } from './icons'
import ScorePredictionForm from './ScorePredictionForm'
import type { Game } from '../types/worldcup'
import type { Team } from '../types/worldcup'
import {
  formatMatchDate,
  getStageLabel,
  getTeamName,
  isFinished,
  isLive,
  parseScorers,
} from '../utils/stats'

interface MatchCardProps {
  game: Game
  teamsMap: Map<string, Team>
  compact?: boolean
}

export default function MatchCard({
  game,
  teamsMap,
  compact = false,
}: MatchCardProps) {
  const home = getTeamName(game, 'home', teamsMap)
  const away = getTeamName(game, 'away', teamsMap)
  const homeTeam = teamsMap.get(game.home_team_id)
  const awayTeam = teamsMap.get(game.away_team_id)
  const live = isLive(game)
  const finished = isFinished(game)
  const homeScorers = parseScorers(game.home_scorers)
  const awayScorers = parseScorers(game.away_scorers)

  return (
    <div
      className={`rounded-xl border bg-wc-card transition-colors ${
        live ? 'border-wc-green shadow-lg shadow-wc-green/20' : 'border-wc-border'
      } ${compact ? 'p-4' : 'p-5'}`}
    >
      <div className="mb-3 flex items-center justify-between text-xs text-gray-400">
        <span>
          {game.type === 'group'
            ? `Group ${game.group} · MD ${game.matchday}`
            : getStageLabel(game.type)}
        </span>
        {live && (
          <span className="flex items-center gap-1 font-semibold text-wc-green">
            <span className="h-2 w-2 animate-pulse rounded-full bg-wc-green" />
            LIVE {game.time_elapsed}
          </span>
        )}
        {!live && !finished && (
          <span>{formatMatchDate(game.local_date)}</span>
        )}
        {finished && <span className="text-gray-500">FT</span>}
      </div>

      <div className="flex items-center justify-between gap-4">
        <div className="flex flex-1 items-center gap-3">
          {homeTeam && (
            <img
              src={homeTeam.flag}
              alt=""
              className="h-8 w-10 rounded object-cover"
            />
          )}
          <span className="font-medium text-white">{home}</span>
        </div>

        <div className="flex min-w-[72px] items-center justify-center gap-2 rounded-lg bg-wc-dark px-3 py-2 font-bold text-white">
          {finished || live ? (
            <>
              <span>{game.home_score}</span>
              <span className="text-gray-500">-</span>
              <span>{game.away_score}</span>
            </>
          ) : (
            <span className="text-sm text-gray-400">vs</span>
          )}
        </div>

        <div className="flex flex-1 items-center justify-end gap-3">
          <span className="text-right font-medium text-white">{away}</span>
          {awayTeam && (
            <img
              src={awayTeam.flag}
              alt=""
              className="h-8 w-10 rounded object-cover"
            />
          )}
        </div>
      </div>

      {!compact && (homeScorers.length > 0 || awayScorers.length > 0) && (
        <div className="mt-3 border-t border-wc-border pt-3 text-xs text-gray-400">
          {homeScorers.length > 0 && (
            <p className="flex items-start gap-1">
              <GoalMarkerIcon className="mt-0.5 shrink-0" />
              <span>
                {home}: {homeScorers.map((g) => `${g.player} ${g.minute}'`).join(', ')}
              </span>
            </p>
          )}
          {awayScorers.length > 0 && (
            <p className="mt-1 flex items-start gap-1">
              <GoalMarkerIcon className="mt-0.5 shrink-0" />
              <span>
                {away}: {awayScorers.map((g) => `${g.player} ${g.minute}'`).join(', ')}
              </span>
            </p>
          )}
        </div>
      )}

      {!compact && (
        <div className="mt-4 space-y-3 border-t border-wc-border pt-4">
          <ScorePredictionForm game={game} teamsMap={teamsMap} compact />
          <Link
            to={`/matches/${game.id}`}
            className="inline-block text-xs text-wc-green hover:underline"
          >
            View details →
          </Link>
        </div>
      )}
    </div>
  )
}
