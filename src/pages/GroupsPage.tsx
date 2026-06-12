import GroupTable from '../components/GroupTable'
import PageBannerScene from '../components/three/PageBannerScene'
import { useWorldCup } from '../hooks/useWorldCup'

export default function GroupsPage() {
  const { groups, teamsMap } = useWorldCup()

  const sortedGroups = [...groups].sort((a, b) =>
    a.name.localeCompare(b.name),
  )

  return (
    <div>
      <div className="mb-8 flex items-center gap-6">
        <PageBannerScene />
        <div>
          <h2 className="text-2xl font-bold text-white">Group Standings</h2>
          <p className="mt-1 text-gray-400">
            Live group tables for all 12 groups (A–L). Top two advance to the
            Round of 32.
          </p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {sortedGroups.map((group) => (
          <GroupTable key={group._id} group={group} teamsMap={teamsMap} />
        ))}
      </div>
    </div>
  )
}
