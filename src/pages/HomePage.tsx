import { Link } from "react-router-dom";
import MatchCard from "../components/MatchCard";
import StatCard from "../components/StatCard";
import TeamFlagsGrid from "../components/TeamFlagsGrid";
import { statIcons } from "../components/icons";
import { useWorldCup } from "../hooks/useWorldCup";
import { isFinished, isLive } from "../utils/stats";

export default function HomePage() {
  const { games, teams, groups, playerStats, teamsMap } = useWorldCup();

  const liveGames = games.filter(isLive);
  const recentResults = games.filter(isFinished).slice().reverse().slice(0, 5);
  const upcoming = games
    .filter((g) => !isFinished(g) && !isLive(g))
    .slice(0, 5);
  const totalGoals = games
    .filter(isFinished)
    .reduce(
      (sum, g) =>
        sum +
        (parseInt(g.home_score, 10) || 0) +
        (parseInt(g.away_score, 10) || 0),
      0,
    );

  return (
    <div className="space-y-10">
      <section className="relative overflow-hidden rounded-2xl border border-wc-border bg-gradient-to-br from-wc-card/90 to-wc-dark/90 p-6 backdrop-blur-sm sm:p-8">
        <TeamFlagsGrid teams={teams} />
      </section>

      <section className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <StatCard label="Teams" value={teams.length} icon={statIcons.teams} />
        <StatCard
          label="Groups"
          value={groups.length}
          icon={statIcons.groups}
        />
        <StatCard
          label="Matches"
          value={games.length}
          icon={statIcons.matches}
        />
        <StatCard
          label="Goals Scored"
          value={totalGoals}
          icon={statIcons.goals}
        />
      </section>

      {liveGames.length > 0 && (
        <section>
          <h3 className="mb-4 text-xl font-bold text-white">Live Now</h3>
          <div className="grid gap-4 md:grid-cols-2">
            {liveGames.map((game) => (
              <MatchCard key={game.id} game={game} teamsMap={teamsMap} />
            ))}
          </div>
        </section>
      )}

      <div className="grid gap-8 lg:grid-cols-2">
        <section>
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-xl font-bold text-white">Recent Results</h3>
            <Link
              to="/matches"
              className="text-sm text-wc-green hover:underline"
            >
              All matches →
            </Link>
          </div>
          <div className="space-y-3">
            {recentResults.length > 0 ? (
              recentResults.map((game) => (
                <MatchCard
                  key={game.id}
                  game={game}
                  teamsMap={teamsMap}
                  compact
                />
              ))
            ) : (
              <p className="text-gray-500">No completed matches yet.</p>
            )}
          </div>
        </section>

        <section>
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-xl font-bold text-white">Upcoming Fixtures</h3>
            <Link
              to="/matches"
              className="text-sm text-wc-green hover:underline"
            >
              Full schedule →
            </Link>
          </div>
          <div className="space-y-3">
            {upcoming.map((game) => (
              <MatchCard
                key={game.id}
                game={game}
                teamsMap={teamsMap}
                compact
              />
            ))}
          </div>
        </section>
      </div>

      {playerStats.length > 0 && (
        <section>
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-xl font-bold text-white">Top Scorers</h3>
            <Link
              to="/players"
              className="text-sm text-wc-green hover:underline"
            >
              All players →
            </Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {playerStats.slice(0, 5).map((player, i) => (
              <div
                key={`${player.teamId}-${player.name}`}
                className="flex items-center gap-3 rounded-xl border border-wc-border bg-wc-card p-4"
              >
                <span className="text-2xl font-bold text-wc-gold">{i + 1}</span>
                <div>
                  <p className="font-semibold text-white">{player.name}</p>
                  <p className="text-xs text-gray-400">
                    {player.teamName} · {player.goals} goal
                    {player.goals !== 1 ? "s" : ""}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
