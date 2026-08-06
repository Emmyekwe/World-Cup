export interface Team {
  _id: string
  id: string
  name_en: string
  name_fa: string
  flag: string
  fifa_code: string
  iso2: string
  groups: string
}

export interface GroupStanding {
  team_id: string
  mp: string
  w: string
  l: string
  d: string
  pts: string
  gf: string
  ga: string
  gd: string
}

export interface Group {
  _id: string
  name: string
  teams: GroupStanding[]
}

export interface Game {
  _id: string
  id: string
  home_team_id: string
  away_team_id: string
  home_score: string
  away_score: string
  home_scorers: string
  away_scorers: string
  home_assists?: string
  away_assists?: string
  group: string
  matchday: string
  local_date: string
  persian_date: string
  stadium_id: string
  finished: string
  time_elapsed: string
  type: string
  home_team_name_en?: string
  home_team_name_fa?: string
  away_team_name_en?: string
  away_team_name_fa?: string
  home_team_label?: string
  away_team_label?: string
}

export interface Stadium {
  _id: string
  id: string
  name_en: string
  name_fa: string
  fifa_name: string
  city_en: string
  country_en: string
  capacity: number
  region: string
}

export interface GoalEvent {
  player: string
  minute: number
  assist?: string
}

export interface PlayerStats {
  name: string
  goals: number
  assists: number
  teamId: string
  teamName: string
  teamFlag: string
  matches: number
}

export interface TeamStats {
  team: Team
  mp: string
  w: string
  l: string
  d: string
  pts: string
  gf: string
  ga: string
  gd: string
  goalsScored: number
  goalsConceded: number
  cleanSheets: number
  topScorers: { name: string; goals: number }[]
}

export interface ScorePrediction {
  gameId: string
  homeScore: number
  awayScore: number
  updatedAt: string
}

export type PredictionAccuracy = 'exact' | 'outcome' | 'wrong' | 'pending'
