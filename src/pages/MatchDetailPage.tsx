import { Link, useParams } from 'react-router-dom'
import AiPredictionCard from '../components/AiPredictionCard'
import { GoalMarkerIcon } from '../components/icons'
import ScorePredictionForm from '../components/ScorePredictionForm'
import { useAiPredictions } from '../hooks/useAiPredictions'
import { useWorldCup } from '../hooks/useWorldCup'
import {
  formatMatchDate,
  getStageLabel,
  getTeamName,
  isFinished,
  isLive,
  parseScorers,
} from '../utils/stats'

export default function MatchDetailPage() {
  const { matchId } = useParams<{ matchId: string }>()
  const { games, teamsMap, stadiums } = useWorldCup()
  const { getPrediction } = useAiPredictions()

  const game = games.find((g) => g.id === matchId)
  const stadium = stadiums.find((s) => s.id === game?.stadium_id)

  if (!game) {
    return (
      <div className="py-12 text-center">
        <p className="text-gray-400">Match not found.</p>
        <Link to="/matches" className="mt-4 inline-block text-wc-green hover:underline">
          ← Back to matches
        </Link>
      </div>
    )
  }

  const home = getTeamName(game, 'home', teamsMap)
  const away = getTeamName(game, 'away', teamsMap)
  const homeTeam = teamsMap.get(game.home_team_id)
  const awayTeam = teamsMap.get(game.away_team_id)
  const homeScorers = parseScorers(game.home_scorers)
  const awayScorers = parseScorers(game.away_scorers)
  const live = isLive(game)
  const finished = isFinished(game)
  const aiPrediction = getPrediction(game.id)

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <Link to="/matches" className="text-sm text-wc-green hover:underline">
        ← All matches
      </Link>

      <div className="rounded-2xl border border-wc-border bg-wc-card p-8">
        <div className="mb-6 text-center text-sm text-gray-400">
          <p>{getStageLabel(game.type)}</p>
          {game.type === 'group' && <p>Group {game.group} · Matchday {game.matchday}</p>}
          <p className="mt-1">{formatMatchDate(game.local_date)}</p>
          {stadium && (
            <p className="mt-1">
              {stadium.name_en}, {stadium.city_en}
            </p>
          )}
        </div>

        {live && (
          <div className="mb-4 flex justify-center">
            <span className="flex items-center gap-2 rounded-full bg-wc-green/20 px-4 py-1 text-sm font-semibold text-wc-green">
              <span className="h-2 w-2 animate-pulse rounded-full bg-wc-green" />
              LIVE · {game.time_elapsed}
            </span>
          </div>
        )}

        <div className="flex items-center justify-between gap-4">
          <div className="flex flex-1 flex-col items-center gap-3">
            {homeTeam && (
              <Link to={`/teams/${homeTeam.id}`}>
                <img
                  src={homeTeam.flag}
                  alt=""
                  className="h-16 w-20 rounded-lg object-cover shadow"
                />
              </Link>
            )}
            <span className="text-center font-bold text-white">{home}</span>
          </div>

          <div className="rounded-xl bg-wc-dark px-6 py-4 text-3xl font-bold text-white">
            {finished || live ? (
              <>
                {game.home_score} - {game.away_score}
              </>
            ) : (
              <span className="text-xl text-gray-400">vs</span>
            )}
          </div>

          <div className="flex flex-1 flex-col items-center gap-3">
            {awayTeam && (
              <Link to={`/teams/${awayTeam.id}`}>
                <img
                  src={awayTeam.flag}
                  alt=""
                  className="h-16 w-20 rounded-lg object-cover shadow"
                />
              </Link>
            )}
            <span className="text-center font-bold text-white">{away}</span>
          </div>
        </div>

        {(homeScorers.length > 0 || awayScorers.length > 0) && (
          <div className="mt-8 border-t border-wc-border pt-6">
            <h3 className="mb-4 text-center font-semibold text-white">
              Goal Scorers
            </h3>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <p className="mb-2 text-sm font-medium text-gray-400">{home}</p>
                {homeScorers.length > 0 ? (
                  <ul className="space-y-1">
                    {homeScorers.map((g) => (
                      <li key={`${g.player}-${g.minute}`} className="flex items-center text-white">
                        <GoalMarkerIcon />
                        {g.player}
                        {g.assist && (
                          <span className="text-gray-400">
                            {' '}
                            (assist: {g.assist})
                          </span>
                        )}{' '}
                        <span className="text-gray-400">{g.minute}&apos;</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-gray-500">—</p>
                )}
              </div>
              <div>
                <p className="mb-2 text-sm font-medium text-gray-400">{away}</p>
                {awayScorers.length > 0 ? (
                  <ul className="space-y-1">
                    {awayScorers.map((g) => (
                      <li key={`${g.player}-${g.minute}`} className="flex items-center text-white">
                        <GoalMarkerIcon />
                        {g.player}
                        {g.assist && (
                          <span className="text-gray-400">
                            {' '}
                            (assist: {g.assist})
                          </span>
                        )}{' '}
                        <span className="text-gray-400">{g.minute}&apos;</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-gray-500">—</p>
                )}
              </div>
            </div>
          </div>
        )}

        <div className="mt-8 border-t border-wc-border pt-6">
          <ScorePredictionForm game={game} teamsMap={teamsMap} />
        </div>

        {!finished && aiPrediction && (
          <div className="mt-6">
            <AiPredictionCard
              game={game}
              teamsMap={teamsMap}
              prediction={aiPrediction}
            />
          </div>
        )}
      </div>
    </div>
  )
}
