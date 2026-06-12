import type { AiPrediction } from '../types/aiPrediction'
import type { Game, Team, TeamStats } from '../types/worldcup'
import type { EspnEvent, EspnOdds } from '../services/espnApi'
import { getEspnEventOdds } from '../services/espnApi'
import { parseEspnEventTeams, teamsMatch } from './teamMatching'
import { getTeamName, isFinished } from './stats'

function parseAmericanOdds(value: string | number | undefined): number | null {
  if (value === undefined || value === null || value === '') return null
  if (typeof value === 'number') return value
  const parsed = parseInt(value.replace(/[^0-9-]/g, ''), 10)
  return Number.isNaN(parsed) ? null : parsed
}

function americanToImplied(odds: number): number {
  if (!odds) return 0
  if (odds > 0) return 100 / (odds + 100)
  return Math.abs(odds) / (Math.abs(odds) + 100)
}

function normalizePercentages(home: number, draw: number, away: number) {
  const total = home + draw + away || 1
  return {
    home: Math.round((home / total) * 100),
    draw: Math.round((draw / total) * 100),
    away: Math.round((away / total) * 100),
  }
}

function deriveScoreFromOdds(odds: EspnOdds): {
  home: number
  away: number
  overUnder: number
} {
  const overUnder = odds.overUnder ?? 2.5
  const spreadRaw =
    odds.spread ??
    parseFloat(odds.pointSpread?.home?.close?.line ?? 'NaN')
  const spread = Number.isFinite(spreadRaw) ? spreadRaw : 0
  const expectedDiff = -spread

  let home = Math.round((overUnder + expectedDiff) / 2)
  let away = Math.round((overUnder - expectedDiff) / 2)
  home = Math.max(0, Math.min(6, home))
  away = Math.max(0, Math.min(6, away))

  return { home, away, overUnder }
}

function buildAdvice(
  home: string,
  away: string,
  homePct: number,
  drawPct: number,
  awayPct: number,
  predictedHome: number,
  predictedAway: number,
): string {
  const score = `${predictedHome}-${predictedAway}`
  if (homePct >= drawPct && homePct >= awayPct) {
    return `${home} favored · predicted ${score}`
  }
  if (awayPct >= drawPct && awayPct >= homePct) {
    return `${away} favored · predicted ${score}`
  }
  return `Draw likely · predicted ${score}`
}

export function predictionFromEspnOdds(
  gameId: string,
  odds: EspnOdds,
  home: string,
  away: string,
): AiPrediction {
  const homeMl =
    odds.homeTeamOdds?.moneyLine ??
    parseAmericanOdds(odds.moneyline?.home?.close?.odds) ??
    0
  const awayMl =
    odds.awayTeamOdds?.moneyLine ??
    parseAmericanOdds(odds.moneyline?.away?.close?.odds) ??
    0
  const drawMl =
    odds.drawOdds?.moneyLine ??
    parseAmericanOdds(odds.moneyline?.draw?.close?.odds) ??
    0

  const pct = normalizePercentages(
    americanToImplied(homeMl),
    americanToImplied(drawMl),
    americanToImplied(awayMl),
  )

  let { home: predictedHome, away: predictedAway, overUnder } =
    deriveScoreFromOdds(odds)

  if (pct.draw >= pct.home && pct.draw >= pct.away) {
    const drawGoals = Math.max(0, Math.round(overUnder / 2))
    predictedHome = drawGoals
    predictedAway = drawGoals
  }

  const confidence = Math.max(pct.home, pct.draw, pct.away)

  return {
    gameId,
    predictedHome,
    predictedAway,
    homeWinPct: pct.home,
    drawPct: pct.draw,
    awayWinPct: pct.away,
    confidence,
    advice: buildAdvice(
      home,
      away,
      pct.home,
      pct.draw,
      pct.away,
      predictedHome,
      predictedAway,
    ),
    overUnder,
    source: 'espn',
  }
}

export function predictionFromModel(
  game: Game,
  teamsMap: Map<string, Team>,
  teamStats: TeamStats[],
): AiPrediction | null {
  if (game.home_team_id === '0' || game.away_team_id === '0') return null

  const homeStats = teamStats.find((s) => s.team.id === game.home_team_id)
  const awayStats = teamStats.find((s) => s.team.id === game.away_team_id)
  if (!homeStats || !awayStats) return null

  const homePlayed =
    parseInt(homeStats.w, 10) +
    parseInt(homeStats.d, 10) +
    parseInt(homeStats.l, 10)
  const awayPlayed =
    parseInt(awayStats.w, 10) +
    parseInt(awayStats.d, 10) +
    parseInt(awayStats.l, 10)

  const homeAttack =
    homePlayed > 0
      ? parseInt(homeStats.gf, 10) / homePlayed
      : homeStats.goalsScored || 1.2
  const awayAttack =
    awayPlayed > 0
      ? parseInt(awayStats.gf, 10) / awayPlayed
      : awayStats.goalsScored || 1.2
  const homeDefense =
    homePlayed > 0
      ? parseInt(homeStats.ga, 10) / homePlayed
      : homeStats.goalsConceded || 1.0
  const awayDefense =
    awayPlayed > 0
      ? parseInt(awayStats.ga, 10) / awayPlayed
      : awayStats.goalsConceded || 1.0

  const homeExpected = Math.max(0.4, (homeAttack + awayDefense) / 2) * 1.08
  const awayExpected = Math.max(0.4, (awayAttack + homeDefense) / 2)

  const predictedHome = Math.min(4, Math.round(homeExpected))
  const predictedAway = Math.min(4, Math.round(awayExpected))

  const diff = predictedHome - predictedAway
  let homeWinPct = 33
  let drawPct = 28
  let awayWinPct = 39

  if (diff > 0) {
    homeWinPct = 48 + diff * 8
    awayWinPct = 22 - diff * 4
    drawPct = 100 - homeWinPct - awayWinPct
  } else if (diff < 0) {
    awayWinPct = 48 + Math.abs(diff) * 8
    homeWinPct = 22 - Math.abs(diff) * 4
    drawPct = 100 - homeWinPct - awayWinPct
  }

  const pct = normalizePercentages(homeWinPct, drawPct, awayWinPct)
  const home = getTeamName(game, 'home', teamsMap)
  const away = getTeamName(game, 'away', teamsMap)

  return {
    gameId: game.id,
    predictedHome,
    predictedAway,
    homeWinPct: pct.home,
    drawPct: pct.draw,
    awayWinPct: pct.away,
    confidence: Math.max(pct.home, pct.draw, pct.away),
    advice: buildAdvice(
      home,
      away,
      pct.home,
      pct.draw,
      pct.away,
      predictedHome,
      predictedAway,
    ),
    overUnder: predictedHome + predictedAway,
    source: 'model',
  }
}

export function matchGameToEspnEvent(
  game: Game,
  teamsMap: Map<string, Team>,
  espnEvents: EspnEvent[],
): EspnEvent | null {
  const home = getTeamName(game, 'home', teamsMap)
  const away = getTeamName(game, 'away', teamsMap)

  return (
    espnEvents.find((event) => {
      const parsed = parseEspnEventTeams(event.name)
      if (!parsed) return false
      return teamsMatch(home, parsed.home) && teamsMatch(away, parsed.away)
    }) ?? null
  )
}

export function buildAiPredictions(
  games: Game[],
  teamsMap: Map<string, Team>,
  teamStats: TeamStats[],
  espnEvents: EspnEvent[],
): Map<string, AiPrediction> {
  const map = new Map<string, AiPrediction>()

  for (const game of games) {
    if (isFinished(game)) continue
    if (game.home_team_id === '0' || game.away_team_id === '0') continue

    const espnEvent = matchGameToEspnEvent(game, teamsMap, espnEvents)
    const odds = espnEvent ? getEspnEventOdds(espnEvent) : null
    const home = getTeamName(game, 'home', teamsMap)
    const away = getTeamName(game, 'away', teamsMap)

    if (odds) {
      try {
        map.set(game.id, predictionFromEspnOdds(game.id, odds, home, away))
      } catch {
        const model = predictionFromModel(game, teamsMap, teamStats)
        if (model) map.set(game.id, model)
      }
      continue
    }

    const model = predictionFromModel(game, teamsMap, teamStats)
    if (model) map.set(game.id, model)
  }

  return map
}

export function getSourceLabel(source: AiPrediction['source']): string {
  switch (source) {
    case 'espn':
      return 'ESPN Analytics'
    case 'api-football':
      return 'API-Football AI'
    default:
      return 'Form-based model'
  }
}
