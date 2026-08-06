import type {
  Game,
  GoalEvent,
  Group,
  PlayerStats,
  Team,
  TeamStats,
} from '../types/worldcup'

export function parseScorers(raw: string | null | undefined): GoalEvent[] {
  if (!raw || raw === 'null' || raw.trim() === '') return []

  const events: GoalEvent[] = []
  const pattern =
    /([^(,{}]+?)(?:\s*\((?:assist:\s*)?([^)]+)\))?\s+(\d+)'/gi
  let match: RegExpExecArray | null

  while ((match = pattern.exec(raw)) !== null) {
    const player = match[1].trim()
    const assist = match[2]?.trim()
    if (!player) continue

    events.push({
      player,
      minute: parseInt(match[3], 10),
      assist: assist || undefined,
    })
  }

  return events
}

function upsertPlayer(
  playerMap: Map<string, PlayerStats>,
  teamId: string,
  playerName: string,
  team: Team | undefined,
  update: (player: PlayerStats) => void,
) {
  const key = `${teamId}:${playerName.toLowerCase()}`
  const existing = playerMap.get(key)

  if (existing) {
    update(existing)
    return
  }

  const player: PlayerStats = {
    name: playerName,
    goals: 0,
    assists: 0,
    teamId,
    teamName: team?.name_en ?? 'Unknown',
    teamFlag: team?.flag ?? '',
    matches: 1,
  }
  update(player)
  playerMap.set(key, player)
}

export function isFinished(game: Game): boolean {
  return game.finished?.toUpperCase() === 'TRUE'
}

export function isLive(game: Game): boolean {
  const elapsed = game.time_elapsed?.toLowerCase()
  return elapsed !== 'notstarted' && elapsed !== 'finished' && !isFinished(game)
}

export function getTeamName(
  game: Game,
  side: 'home' | 'away',
  teamsMap: Map<string, Team>,
): string {
  const id = side === 'home' ? game.home_team_id : game.away_team_id
  const label =
    side === 'home' ? game.home_team_label : game.away_team_label
  const embedded =
    side === 'home' ? game.home_team_name_en : game.away_team_name_en

  if (id !== '0' && teamsMap.has(id)) {
    return teamsMap.get(id)!.name_en
  }
  return embedded || label || 'TBD'
}

export function buildPlayerStats(
  games: Game[],
  teams: Team[],
): PlayerStats[] {
  const teamsMap = new Map(teams.map((t) => [t.id, t]))
  const playerMap = new Map<string, PlayerStats>()

  for (const game of games) {
    if (!isFinished(game)) continue

    const sides: {
      scorers: string
      assists?: string
      teamId: string
    }[] = [
      {
        scorers: game.home_scorers,
        assists: game.home_assists,
        teamId: game.home_team_id,
      },
      {
        scorers: game.away_scorers,
        assists: game.away_assists,
        teamId: game.away_team_id,
      },
    ]

    for (const { scorers, assists, teamId } of sides) {
      if (teamId === '0') continue
      const team = teamsMap.get(teamId)
      const goals = parseScorers(scorers)
      const assistOnly = parseScorers(assists)

      for (const goal of goals) {
        upsertPlayer(playerMap, teamId, goal.player, team, (player) => {
          player.goals += 1
        })

        if (goal.assist) {
          upsertPlayer(playerMap, teamId, goal.assist, team, (player) => {
            player.assists += 1
          })
        }
      }

      for (const assist of assistOnly) {
        upsertPlayer(playerMap, teamId, assist.player, team, (player) => {
          player.assists += 1
        })
      }
    }
  }

  return [...playerMap.values()]
    .filter((player) => player.goals > 0 || player.assists > 0)
    .sort((a, b) => b.goals - a.goals || b.assists - a.assists)
}

export function buildTeamStats(
  teams: Team[],
  groups: Group[],
  games: Game[],
): TeamStats[] {
  const standingMap = new Map<string, Group['teams'][0]>()

  for (const group of groups) {
    for (const standing of group.teams) {
      standingMap.set(standing.team_id, standing)
    }
  }

  const scorerCounts = new Map<string, Map<string, number>>()

  for (const game of games) {
    if (!isFinished(game)) continue

    for (const side of ['home', 'away'] as const) {
      const teamId = side === 'home' ? game.home_team_id : game.away_team_id
      if (teamId === '0') continue

      const goals = parseScorers(
        side === 'home' ? game.home_scorers : game.away_scorers,
      )
      if (!scorerCounts.has(teamId)) {
        scorerCounts.set(teamId, new Map())
      }
      const teamScorers = scorerCounts.get(teamId)!

      for (const g of goals) {
        teamScorers.set(g.player, (teamScorers.get(g.player) ?? 0) + 1)
      }
    }
  }

  return teams
    .map((team) => {
      const standing = standingMap.get(team.id)
      const scorers = scorerCounts.get(team.id) ?? new Map()
      const topScorers = [...scorers.entries()]
        .map(([name, goals]) => ({ name, goals }))
        .sort((a, b) => b.goals - a.goals)

      let goalsScored = 0
      let goalsConceded = 0
      let cleanSheets = 0

      for (const game of games) {
        if (!isFinished(game)) continue
        if (game.home_team_id === team.id) {
          goalsScored += parseInt(game.home_score, 10) || 0
          goalsConceded += parseInt(game.away_score, 10) || 0
          if (parseInt(game.away_score, 10) === 0) cleanSheets += 1
        } else if (game.away_team_id === team.id) {
          goalsScored += parseInt(game.away_score, 10) || 0
          goalsConceded += parseInt(game.home_score, 10) || 0
          if (parseInt(game.home_score, 10) === 0) cleanSheets += 1
        }
      }

      return {
        team,
        mp: standing?.mp ?? '0',
        w: standing?.w ?? '0',
        l: standing?.l ?? '0',
        d: standing?.d ?? '0',
        pts: standing?.pts ?? '0',
        gf: standing?.gf ?? String(goalsScored),
        ga: standing?.ga ?? String(goalsConceded),
        gd: standing?.gd ?? String(goalsScored - goalsConceded),
        goalsScored,
        goalsConceded,
        cleanSheets,
        topScorers,
      }
    })
    .sort((a, b) => parseInt(b.pts, 10) - parseInt(a.pts, 10))
}

export function getTeamGames(teamId: string, games: Game[]): Game[] {
  return games.filter(
    (g) => g.home_team_id === teamId || g.away_team_id === teamId,
  )
}

export function formatMatchDate(dateStr: string): string {
  const [datePart, timePart] = dateStr.split(' ')
  if (!datePart) return dateStr
  const [month, day, year] = datePart.split('/')
  const date = new Date(`${year}-${month}-${day}T${timePart ?? '00:00'}`)
  return date.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function getStageLabel(type: string): string {
  const labels: Record<string, string> = {
    group: 'Group Stage',
    r32: 'Round of 32',
    r16: 'Round of 16',
    qf: 'Quarter-Final',
    sf: 'Semi-Final',
    third: 'Third Place',
    final: 'Final',
  }
  return labels[type] ?? type.toUpperCase()
}
