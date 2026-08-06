import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { fetchTournamentData } from '../services/api'
import type { TournamentDataSource } from '../services/api'
import { loadTournamentCache } from '../utils/apiCache'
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
  dataSource: TournamentDataSource
  cacheAge: number | null
  refreshing: boolean
  refetch: () => void
}

const WorldCupContext = createContext<WorldCupContextValue | null>(null)

export function WorldCupProvider({ children }: { children: ReactNode }) {
  const [teams, setTeams] = useState<Team[]>([])
  const [groups, setGroups] = useState<Group[]>([])
  const [games, setGames] = useState<Game[]>([])
  const [stadiums, setStadiums] = useState<Stadium[]>([])
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [dataSource, setDataSource] = useState<TournamentDataSource>('live')
  const [cacheAge, setCacheAge] = useState<number | null>(null)

  const applyData = (
    teams: Team[],
    groups: Group[],
    games: Game[],
    stadiums: Stadium[],
    source: TournamentDataSource,
    savedAt?: number,
  ) => {
    setTeams(teams)
    setGroups(groups)
    setGames(games)
    setStadiums(stadiums)
    setDataSource(source)
    setCacheAge(savedAt ?? null)
  }

  const loadData = async (background = false) => {
    if (background) {
      setRefreshing(true)
    } else {
      setLoading(true)
      setError(null)
    }

    try {
      const result = await fetchTournamentData()
      applyData(
        result.teams,
        result.groups,
        result.games,
        result.stadiums,
        result.source,
        result.cacheAge,
      )
      setError(null)
    } catch (err) {
      if (!background) {
        setError(err instanceof Error ? err.message : 'Failed to load data')
      }
    } finally {
      if (background) setRefreshing(false)
      else setLoading(false)
    }
  }

  useEffect(() => {
    const cached = loadTournamentCache()
    if (cached) {
      applyData(
        cached.teams,
        cached.groups,
        cached.games,
        cached.stadiums,
        'cached',
        cached.savedAt,
      )
      setLoading(false)
      void loadData(true)
      return
    }
    void loadData()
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
        dataSource,
        cacheAge,
        refreshing,
        refetch: () => loadData(),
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
