import DashboardLayout from "@/components/layout/DashboardLayout";

const threads = [
  { title: "Best approach for long-form document summarization?", author: "Alex Chen", replies: 24, views: 891, category: "Techniques", time: "2h ago", hot: true },
  { title: "How do you handle token limits in system prompts?", author: "Priya N.", replies: 18, views: 654, category: "Help", time: "4h ago", hot: false },
  { title: "Share your best coding-assistant prompt setup", author: "David K.", replies: 41, views: 1432, category: "Share", time: "6h ago", hot: true },
  { title: "Claude vs GPT-4o for creative writing prompts — comparison thread", author: "Emma Z.", replies: 57, views: 2109, category: "Discussion", time: "Yesterday", hot: true },
  { title: "Jailbreak resistance — how to harden system prompts", author: "Marcus L.", replies: 33, views: 987, category: "Security", time: "Yesterday", hot: false },
  { title: "Structured output templates for JSON generation", author: "Yuki T.", replies: 15, views: 543, category: "Techniques", time: "2d ago", hot: false },
];

const catColor: Record<string, string> = {
  Techniques: "text-primary",
  Help: "text-amber-400",
  Share: "text-emerald-400",
  Discussion: "text-purple-400",
  Security: "text-rose-400",
};

export default function ForumPage() {
  return (
    <DashboardLayout>
      <div className="p-6 max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-semibold text-on-surface">Forum</h2>
            <p className="text-sm text-on-surface-variant mt-0.5">Community discussions on prompt engineering</p>
          </div>
          <button className="btn-primary text-sm">
            <span className="material-symbols-outlined" style={{ fontSize: 14 }}>edit</span>
            New post
          </button>
        </div>

        {/* Threads */}
        <div className="card overflow-hidden">
          <div className="grid grid-cols-12 px-4 py-2.5 border-b border-outline-variant">
            <span className="col-span-8 sm:col-span-7 section-label">Thread</span>
            <span className="hidden sm:block col-span-2 section-label text-right">Replies</span>
            <span className="hidden sm:block col-span-2 section-label text-right">Views</span>
            <span className="col-span-4 sm:col-span-1 section-label text-right">Time</span>
          </div>

          {threads.map((t, i) => (
            <div
              key={i}
              className="grid grid-cols-12 px-4 py-3.5 border-b border-outline-variant last:border-0 hover:bg-surface-container-high transition-colors items-start group cursor-pointer"
            >
              <div className="col-span-8 sm:col-span-7 pr-4 min-w-0">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <span className={`text-[10px] font-semibold ${catColor[t.category] || "text-on-surface-variant"}`}>
                    {t.category}
                  </span>
                  {t.hot && (
                    <span className="text-[9px] font-bold text-amber-500 flex items-center">
                      🔥 Hot
                    </span>
                  )}
                </div>
                <p className="text-sm font-medium text-on-surface group-hover:text-primary transition-colors truncate">
                  {t.title}
                </p>
                <p className="text-xs text-on-surface-variant mt-0.5">
                  by {t.author} <span className="sm:hidden">· {t.replies} replies</span>
                </p>
              </div>
              <span className="hidden sm:block col-span-2 text-sm text-on-surface-variant text-right">{t.replies}</span>
              <span className="hidden sm:block col-span-2 text-sm text-on-surface-variant text-right">{t.views}</span>
              <span className="col-span-4 sm:col-span-1 text-xs text-on-surface-variant text-right whitespace-nowrap">{t.time}</span>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}