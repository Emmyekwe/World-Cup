const TEAM_ALIASES: Record<string, string[]> = {
  'bosnia and herzegovina': ['bosnia', 'bosnia-herzegovina', 'bosnia herzegovina'],
  'south korea': ['korea republic', 'korea', 'south korea', 'republic of korea'],
  'czech republic': ['czechia', 'czech republic'],
  'united states': ['united states', 'usa', 'us'],
  'ivory coast': ['ivory coast', "cote d'ivoire", 'cote divoire'],
  'curacao': ['curacao', 'curaçao'],
  'cape verde': ['cape verde', 'cabo verde'],
  'saudi arabia': ['saudi arabia', 'ksa'],
  'south africa': ['south africa', 'rsa'],
}

export function normalizeTeamName(name: string): string {
  return name
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function teamTokens(name: string): string[] {
  const normalized = normalizeTeamName(name)
  const aliases = TEAM_ALIASES[normalized] ?? [normalized]
  return aliases.flatMap((alias) => alias.split(' ').filter(Boolean))
}

export function teamsMatch(a: string, b: string): boolean {
  const na = normalizeTeamName(a)
  const nb = normalizeTeamName(b)
  if (na === nb) return true

  const aliasesA = TEAM_ALIASES[na] ?? [na]
  const aliasesB = TEAM_ALIASES[nb] ?? [nb]

  if (aliasesA.some((x) => aliasesB.includes(x))) return true
  if (na.includes(nb) || nb.includes(na)) return true

  const tokensA = teamTokens(a)
  const tokensB = teamTokens(b)
  return tokensA.some((t) => tokensB.includes(t) && t.length > 3)
}

export function parseEspnEventTeams(eventName: string): {
  away: string
  home: string
} | null {
  const parts = eventName.split(' at ')
  if (parts.length !== 2) return null
  return { away: parts[0].trim(), home: parts[1].trim() }
}
