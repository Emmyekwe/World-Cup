import type { Game, Group, Stadium, Team } from '../types/worldcup'

const BASE_URL = import.meta.env.DEV ? '/api' : 'https://worldcup26.ir'

async function fetchJson<T>(endpoint: string): Promise<T> {
  const response = await fetch(`${BASE_URL}${endpoint}`)
  if (!response.ok) {
    throw new Error(`API error: ${response.status} ${response.statusText}`)
  }
  return response.json() as Promise<T>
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
    return null
  }
}
