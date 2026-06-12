import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { fetchGames, fetchGroups, fetchStadiums, fetchTeams } from '../services/api'
import type { Game, Group, Stadium, Team } from '../types/worldcup'
import {
  buildPlayerStats,
  buildTeamStats,
} from '../utils/stats'
import type { PlayerStats, TeamStats } from '../types/worldcup'

interface WorldCupContextValue {
  teams: Team[]
  groups: Group[]
  games: Game[]
  stadiums: Stadium[]
  teamStats: TeamStats[]
  playerStats: PlayerStats[]
  teamsMap: Map<string, Team>
  loading: boolean
  error: string | null
  refetch: () => void
}

const WorldCupContext = createContext<WorldCupContextValue | null>(null)

export function WorldCupProvider({ children }: { children: ReactNode }) {
  const [teams, setTeams] = useState<Team[]>([])
  const [groups, setGroups] = useState<Group[]>([])
  const [games, setGames] = useState<Game[]>([])
  const [stadiums, setStadiums] = useState<Stadium[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const loadData = async () => {
    setLoading(true)
    setError(null)
    try {
      const [teamsData, groupsData, gamesData, stadiumsData] = await Promise.all([
        fetchTeams(),
        fetchGroups(),
        fetchGames(),
        fetchStadiums(),
      ])
      setTeams(teamsData)
      setGroups(groupsData)
      setGames(gamesData)
      setStadiums(stadiumsData)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load data')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadData()
  }, [])

  const teamsMap = useMemo(
    () => new Map(teams.map((t) => [t.id, t])),
    [teams],
  )

  const teamStats = useMemo(
    () => buildTeamStats(teams, groups, games),
    [teams, groups, games],
  )

  const playerStats = useMemo(
    () => buildPlayerStats(games, teams),
    [games, teams],
  )

  return (
    <WorldCupContext.Provider
      value={{
        teams,
        groups,
        games,
        stadiums,
        teamStats,
        playerStats,
        teamsMap,
        loading,
        error,
        refetch: loadData,
      }}
    >
      {children}
    </WorldCupContext.Provider>
  )
}

export function useWorldCup() {
  const ctx = useContext(WorldCupContext)
  if (!ctx) {
    throw new Error('useWorldCup must be used within WorldCupProvider')
  }
  return ctx
}
