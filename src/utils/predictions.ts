import type { Game, PredictionAccuracy, ScorePrediction } from '../types/worldcup'
import { isFinished } from './stats'

export function evaluatePrediction(
  prediction: ScorePrediction | undefined,
  game: Game,
): PredictionAccuracy {
  if (!prediction || !isFinished(game)) return 'pending'

  const actualHome = parseInt(game.home_score, 10) || 0
  const actualAway = parseInt(game.away_score, 10) || 0

  if (
    prediction.homeScore === actualHome &&
    prediction.awayScore === actualAway
  ) {
    return 'exact'
  }

  const predDiff = prediction.homeScore - prediction.awayScore
  const actualDiff = actualHome - actualAway

  if (Math.sign(predDiff) === Math.sign(actualDiff)) return 'outcome'

  return 'wrong'
}

export function getPredictionLabel(accuracy: PredictionAccuracy): string {
  switch (accuracy) {
    case 'exact':
      return 'Exact score'
    case 'outcome':
      return 'Correct result'
    case 'wrong':
      return 'Incorrect'
    default:
      return 'Pending'
  }
}

export function getPredictionStats(
  predictions: Record<string, ScorePrediction>,
  games: Game[],
) {
  let exact = 0
  let outcome = 0
  let wrong = 0
  let pending = 0

  for (const game of games) {
    const accuracy = evaluatePrediction(predictions[game.id], game)
    if (accuracy === 'exact') exact += 1
    else if (accuracy === 'outcome') outcome += 1
    else if (accuracy === 'wrong') wrong += 1
    else if (predictions[game.id]) pending += 1
  }

  return {
    total: Object.keys(predictions).length,
    exact,
    outcome,
    wrong,
    pending,
    points: exact * 3 + outcome,
  }
}
