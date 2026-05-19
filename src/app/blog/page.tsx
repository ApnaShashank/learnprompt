import DashboardLayout from "@/components/layout/DashboardLayout";
import Link from "next/link";

const articles = [
  { title: "The Anatomy of a Zero-Shot Failure", author: "Alex Chen", date: "Oct 15, 2026", readTime: "6 min", category: "Engineering" },
  { title: "Optimizing for Claude 3.5 Sonnet's Context Window", author: "Sarah Jenkins", date: "Oct 10, 2026", readTime: "8 min", category: "Model Updates" },
  { title: "Monetizing Your Architectures in the Marketplace", author: "Creator Team", date: "Oct 5, 2026", readTime: "5 min", category: "Community" },
  { title: "Introducing the Prompt Clinic V2", author: "LearnPrompt Team", date: "Oct 18, 2026", readTime: "4 min", category: "Platform Update" },
  { title: "Chain-of-Thought: A Practical Deep Dive", author: "David Kim", date: "Sep 28, 2026", readTime: "10 min", category: "Engineering" },
  { title: "Prompt Security in Production Systems", author: "Priya Nair", date: "Sep 20, 2026", readTime: "7 min", category: "Security" },
];

export default function BlogPage() {
  const [featured, ...rest] = articles;

  return (
    <DashboardLayout>
      <div className="p-6 max-w-4xl mx-auto">
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-on-surface">Blog</h2>
          <p className="text-sm text-on-surface-variant mt-0.5">Insights, updates, and engineering deep dives</p>
        </div>

        {/* Featured */}
        <div className="card p-6 mb-6 group cursor-pointer hover:border-primary/30 transition-colors">
          <div className="flex items-center gap-2 mb-3">
            <span className="tag bg-primary/10 text-primary border-primary/20">{featured.category}</span>
            <span className="text-xs text-on-surface-variant">{featured.date} · {featured.readTime} read</span>
          </div>
          <h3 className="text-xl font-bold text-on-surface group-hover:text-primary transition-colors mb-2">
            {featured.title}
          </h3>
          <p className="text-sm text-on-surface-variant">by {featured.author}</p>
        </div>

        {/* Articles list */}
        <div className="card overflow-hidden">
          <div className="px-4 py-2.5 border-b border-outline-variant">
            <span className="section-label">Latest articles</span>
          </div>
          {rest.map((a) => (
            <div
              key={a.title}
              className="flex items-center gap-4 px-4 py-3.5 border-b border-outline-variant last:border-0 hover:bg-surface-container-high transition-colors group cursor-pointer"
            >
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-on-surface group-hover:text-primary transition-colors truncate">
                  {a.title}
                </p>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="tag">{a.category}</span>
                  <span className="text-xs text-on-surface-variant">{a.date}</span>
                </div>
              </div>
              <div className="shrink-0 text-right">
                <p className="text-xs text-on-surface-variant">{a.readTime} read</p>
                <p className="text-xs text-on-surface-variant">{a.author}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}