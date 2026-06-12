export interface EspnOdds {
  provider?: { name?: string }
  overUnder?: number
  spread?: number
  homeTeamOdds?: { favorite?: boolean; moneyLine?: number }
  awayTeamOdds?: { favorite?: boolean; moneyLine?: number }
  drawOdds?: { moneyLine?: number }
  moneyline?: {
    home?: { close?: { odds?: string } }
    away?: { close?: { odds?: string } }
    draw?: { close?: { odds?: string } }
  }
  pointSpread?: {
    home?: { close?: { line?: string } }
  }
}

export interface EspnEvent {
  id: string
  date: string
  name: string
  competitions?: Array<{
    odds?: EspnOdds[]
    competitors?: Array<{
      homeAway: string
      team: { displayName: string; abbreviation: string }
    }>
  }>
}

interface EspnScoreboardResponse {
  events: EspnEvent[]
}

const ESPN_BASE = import.meta.env.DEV
  ? '/espn/apis/site/v2/sports/soccer/fifa.world'
  : 'https://site.api.espn.com/apis/site/v2/sports/soccer/fifa.world'

export async function fetchEspnWorldCupEvents(): Promise<EspnEvent[]> {
  const response = await fetch(
    `${ESPN_BASE}/scoreboard?dates=20260611-20260719&limit=200`,
  )
  if (!response.ok) {
    throw new Error(`ESPN API error: ${response.status}`)
  }
  const data = (await response.json()) as EspnScoreboardResponse
  return (data.events ?? []).filter(
    (event): event is EspnEvent =>
      event != null && typeof event === 'object' && Boolean(event.id),
  )
}

export function getEspnEventOdds(event: EspnEvent): EspnOdds | null {
  const raw = event.competitions?.[0]?.odds
  if (!raw?.length) return null

  const odds = raw.filter(
    (entry): entry is EspnOdds =>
      entry != null && typeof entry === 'object',
  )
  if (!odds.length) return null

  const draftKings = odds.find((o) => o.provider?.name === 'DraftKings')
  const selected =
    draftKings ?? odds.find((o) => hasUsableOdds(o)) ?? null

  return selected && hasUsableOdds(selected) ? selected : null
}

function hasUsableOdds(odds: EspnOdds): boolean {
  return (
    odds.overUnder != null ||
    odds.spread != null ||
    odds.homeTeamOdds?.moneyLine != null ||
    odds.awayTeamOdds?.moneyLine != null ||
    odds.drawOdds?.moneyLine != null ||
    odds.moneyline?.home?.close?.odds != null ||
    odds.moneyline?.away?.close?.odds != null
  )
}
