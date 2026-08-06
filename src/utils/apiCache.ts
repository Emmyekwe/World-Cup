import type { Game, Group, Stadium, Team } from '../types/worldcup'

const CACHE_KEY = 'wc2026-tournament-cache'

export interface TournamentCache {
  savedAt: number
  teams: Team[]
  groups: Group[]
  games: Game[]
  stadiums: Stadium[]
}

export function loadTournamentCache(): TournamentCache | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY)
    if (!raw) return null
    return JSON.parse(raw) as TournamentCache
  } catch {
    return null
  }
}

export function saveTournamentCache(data: Omit<TournamentCache, 'savedAt'>): void {
  try {
    const payload: TournamentCache = { ...data, savedAt: Date.now() }
    localStorage.setItem(CACHE_KEY, JSON.stringify(payload))
  } catch {
    // Storage full or unavailable — ignore
  }
}

export function formatCacheAge(savedAt: number): string {
  const minutes = Math.floor((Date.now() - savedAt) / 60_000)
  if (minutes < 1) return 'just now'
  if (minutes < 60) return `${minutes}m ago`
  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `${hours}h ago`
  return `${Math.floor(hours / 24)}d ago`
}
