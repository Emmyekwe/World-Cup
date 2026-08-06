import type { Game, Group, Stadium, Team } from '../types/worldcup'
import {
  loadTournamentCache,
  saveTournamentCache,
  type TournamentCache,
} from '../utils/apiCache'

const API_ORIGIN = 'https://worldcup26.ir'

/** Dev: try Vite proxy first, then browser-direct (avoids Node TLS issues on corp networks). */
const BASE_URLS = import.meta.env.DEV ? ['/api', API_ORIGIN] : [API_ORIGIN]

const MAX_RETRIES = 2
const REQUEST_TIMEOUT_MS = 20_000

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

async function fetchWithRetry(url: string): Promise<Response> {
  let lastError: Error | null = null

  for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
    if (attempt > 0) await delay(attempt * 600)

    try {
      const response = await fetch(url, {
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      })

      if (response.ok) return response

      lastError = new Error(`API error: ${response.status} ${response.statusText}`)
      if (response.status >= 500 && attempt < MAX_RETRIES) continue
      throw lastError
    } catch (err) {
      lastError = err instanceof Error ? err : new Error('Request failed')
      if (attempt < MAX_RETRIES) continue
      throw lastError
    }
  }

  throw lastError ?? new Error('Request failed')
}

async function fetchJson<T>(endpoint: string): Promise<T> {
  let lastError: Error | null = null

  for (const base of BASE_URLS) {
    try {
      const response = await fetchWithRetry(`${base}${endpoint}`)
      return (await response.json()) as T
    } catch (err) {
      lastError = err instanceof Error ? err : new Error('Request failed')
    }
  }

  throw lastError ?? new Error('API unreachable')
}

export interface TournamentData {
  teams: Team[]
  groups: Group[]
  games: Game[]
  stadiums: Stadium[]
}

export type TournamentDataSource = 'live' | 'cached'

export interface TournamentFetchResult extends TournamentData {
  source: TournamentDataSource
  cacheAge?: number
}

export async function fetchTournamentData(): Promise<TournamentFetchResult> {
  try {
    const [teams, groups, games, stadiums] = await Promise.all([
      fetchTeams(),
      fetchGroups(),
      fetchGames(),
      fetchStadiums(),
    ])

    saveTournamentCache({ teams, groups, games, stadiums })
    return { teams, groups, games, stadiums, source: 'live' }
  } catch (err) {
    const cached = loadTournamentCache()
    if (cached) {
      return {
        teams: cached.teams,
        groups: cached.groups,
        games: cached.games,
        stadiums: cached.stadiums,
        source: 'cached',
        cacheAge: cached.savedAt,
      }
    }
    throw err
  }
}

export async function fetchTeams(): Promise<Team[]> {
  const data = await fetchJson<{ teams: Team[] }>('/get/teams')
  return data.teams
}

export async function fetchGroups(): Promise<Group[]> {
  const data = await fetchJson<{ groups: Group[] }>('/get/groups')
  return data.groups
}

export async function fetchGames(): Promise<Game[]> {
  const data = await fetchJson<{ games: Game[] }>('/get/games')
  return data.games
}

export async function fetchStadiums(): Promise<Stadium[]> {
  const data = await fetchJson<{ stadiums: Stadium[] }>('/get/stadiums')
  return data.stadiums
}

export async function fetchTeamById(teamId: string): Promise<Team | null> {
  try {
    const data = await fetchJson<{ team: Team }>(`/get/team/${teamId}`)
    return data.team
  } catch {
    const cached = loadTournamentCache()
    return cached?.teams.find((t) => t.id === teamId) ?? null
  }
}

export function getCachedTournamentData(): TournamentCache | null {
  return loadTournamentCache()
}
