import { useMemo, useState } from 'react'
import TeamCard from '../components/TeamCard'
import MiniBallScene from '../components/three/MiniBallScene'
import { useWorldCup } from '../hooks/useWorldCup'

export default function TeamsPage() {
  const { teams } = useWorldCup()
  const [search, setSearch] = useState('')
  const [groupFilter, setGroupFilter] = useState('')

  const groups = useMemo(
    () => [...new Set(teams.map((t) => t.groups))].sort(),
    [teams],
  )

  const filtered = useMemo(() => {
    return teams.filter((team) => {
      const matchesSearch =
        team.name_en.toLowerCase().includes(search.toLowerCase()) ||
        team.fifa_code.toLowerCase().includes(search.toLowerCase())
      const matchesGroup = !groupFilter || team.groups === groupFilter
      return matchesSearch && matchesGroup
    })
  }, [teams, search, groupFilter])

  return (
    <div>
      <div className="mb-8 flex items-center gap-6">
        <MiniBallScene />
        <div>
          <h2 className="text-2xl font-bold text-white">Teams</h2>
          <p className="mt-1 text-gray-400">
            All 48 nations qualified for World Cup 2026.
          </p>
        </div>
      </div>

      <div className="mb-6 flex flex-col gap-4 sm:flex-row">
        <input
          type="search"
          placeholder="Search by name or FIFA code..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 rounded-lg border border-wc-border bg-wc-card px-4 py-2 text-white placeholder-gray-500 outline-none focus:border-wc-green"
        />
        <select
          value={groupFilter}
          onChange={(e) => setGroupFilter(e.target.value)}
          className="rounded-lg border border-wc-border bg-wc-card px-4 py-2 text-white outline-none focus:border-wc-green"
        >
          <option value="">All Groups</option>
          {groups.map((g) => (
            <option key={g} value={g}>
              Group {g}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
        {filtered.map((team) => (
          <TeamCard key={team.id} team={team} />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="py-12 text-center text-gray-500">No teams found.</p>
      )}
    </div>
  )
}
