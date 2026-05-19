import DashboardLayout from "@/components/layout/DashboardLayout";
import Image from "next/image";

const leaders = [
  { rank: 1, name: "Arjun Shah", username: "@arjunbuilds", prompts: 340, upvotes: "12.4k", badges: ["🏆", "⚡"] },
  { rank: 2, name: "Emma Zhao", username: "@emmaai", prompts: 291, upvotes: "10.1k", badges: ["🎯"] },
  { rank: 3, name: "David Kim", username: "@davidprompts", prompts: 278, upvotes: "9.8k", badges: ["🔬", "⚡"] },
  { rank: 4, name: "Priya Nair", username: "@priyacreates", prompts: 256, upvotes: "8.7k", badges: [] },
  { rank: 5, name: "Luca Rossi", username: "@lucarossi", prompts: 244, upvotes: "8.1k", badges: ["🎯"] },
  { rank: 6, name: "Sofia Chen", username: "@sofiaprompts", prompts: 231, upvotes: "7.5k", badges: [] },
  { rank: 7, name: "James Park", username: "@jparkdev", prompts: 218, upvotes: "6.9k", badges: [] },
  { rank: 8, name: "Anita Rao", username: "@anitabuilds", prompts: 205, upvotes: "6.2k", badges: ["🔬"] },
  { rank: 9, name: "Marcus Liu", username: "@marcusliu", prompts: 193, upvotes: "5.8k", badges: [] },
  { rank: 10, name: "Yuki Tanaka", username: "@yukiprompts", prompts: 181, upvotes: "5.3k", badges: [] },
];

const rankBadge = (rank: number) => {
  if (rank === 1) return "text-amber-400";
  if (rank === 2) return "text-slate-400";
  if (rank === 3) return "text-amber-600";
  return "text-on-surface-variant";
};

export default function LeaderboardPage() {
  return (
    <DashboardLayout>
      <div className="p-6 max-w-3xl mx-auto">
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-on-surface">Leaderboard</h2>
          <p className="text-sm text-on-surface-variant mt-0.5">Top prompt engineers this month</p>
        </div>

        {/* Top 3 */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {[leaders[1], leaders[0], leaders[2]].map((l, i) => (
            <div
              key={l.rank}
              className={`card p-4 text-center flex flex-col items-center ${i === 1 ? "border-primary/30" : ""}`}
            >
              <div className={`rounded-full border-2 mb-3 relative overflow-hidden shrink-0 ${
                i === 1 ? "w-14 h-14 border-primary" : "w-10 h-10 border-outline"
              }`}>
                <Image
                  src={`https://api.dicebear.com/7.x/initials/svg?seed=${l.name}&backgroundColor=8b5cf6`}
                  alt={l.name}
                  fill
                  sizes={i === 1 ? "56px" : "40px"}
                  className="object-cover"
                />
              </div>
              <span className={`text-lg font-bold ${rankBadge(l.rank)}`}>#{l.rank}</span>
              <p className="text-xs font-semibold text-on-surface mt-1 truncate w-full">{l.name}</p>
              <p className="text-xs text-on-surface-variant">{l.upvotes} ↑</p>
            </div>
          ))}
        </div>

        {/* Full table */}
        <div className="card overflow-hidden">
          <div className="grid grid-cols-12 px-4 py-2.5 border-b border-outline-variant">
            <span className="col-span-1 section-label">#</span>
            <span className="col-span-8 sm:col-span-5 section-label">Engineer</span>
            <span className="hidden sm:block col-span-2 section-label text-right">Prompts</span>
            <span className="col-span-3 sm:col-span-2 section-label text-right">Upvotes</span>
            <span className="hidden sm:block col-span-2 section-label text-right">Badges</span>
          </div>
          {leaders.map((l) => (
            <div
              key={l.rank}
              className="grid grid-cols-12 px-4 py-3 border-b border-outline-variant last:border-0 hover:bg-surface-container-high transition-colors items-center"
            >
              <span className={`col-span-1 text-sm font-bold ${rankBadge(l.rank)}`}>{l.rank}</span>
              <div className="col-span-8 sm:col-span-5 flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-full border border-outline-variant shrink-0 relative overflow-hidden">
                  <Image
                    src={`https://api.dicebear.com/7.x/initials/svg?seed=${l.name}&backgroundColor=8b5cf6`}
                    alt={l.name}
                    fill
                    sizes="28px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-on-surface truncate">{l.name}</p>
                  <p className="text-xs text-on-surface-variant truncate">{l.username}</p>
                </div>
              </div>
              <span className="hidden sm:block col-span-2 text-sm text-on-surface-variant text-right">{l.prompts}</span>
              <span className="col-span-3 sm:col-span-2 text-sm text-on-surface-variant text-right">{l.upvotes}</span>
              <span className="hidden sm:block col-span-2 text-right">{l.badges.join(" ") || "—"}</span>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}