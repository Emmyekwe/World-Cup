export interface AiPrediction {
  gameId: string
  predictedHome: number
  predictedAway: number
  homeWinPct: number
  drawPct: number
  awayWinPct: number
  confidence: number
  advice: string
  overUnder: number | null
  source: 'espn' | 'api-football' | 'model'
}
