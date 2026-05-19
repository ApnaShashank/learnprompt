import DashboardLayout from "@/components/layout/DashboardLayout";

const history = [
  { title: "SQL Query Optimizer", category: "Coding", model: "GPT-4o", time: "2 minutes ago", tokens: 812 },
  { title: "Bio-Mimetic Logo Concept", category: "Creative", model: "DALL·E 3", time: "1 hour ago", tokens: 1240 },
  { title: "Legal Doc Simplifier", category: "Writing", model: "Claude 3.5", time: "4 hours ago", tokens: 2104 },
  { title: "Refactoring Bot", category: "Coding", model: "GPT-4o", time: "Yesterday", tokens: 654 },
  { title: "Product Launch Email", category: "Marketing", model: "GPT-4o", time: "2 days ago", tokens: 987 },
  { title: "Recursive Logic Architect", category: "System", model: "Claude 3.5", time: "3 days ago", tokens: 1560 },
  { title: "Quantum Physics Tutor", category: "Learning", model: "Gemini 1.5", time: "4 days ago", tokens: 1823 },
  { title: "Narrative Arc Synthesis", category: "Creative", model: "GPT-4o", time: "5 days ago", tokens: 765 },
];

export default function HistoryPage() {
  return (
    <DashboardLayout>
      <div className="p-6 max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-semibold text-on-surface">History</h2>
            <p className="text-sm text-on-surface-variant mt-0.5">Your recent prompt sessions</p>
          </div>
          <button className="btn-ghost text-sm text-error hover:border-error/40 hover:bg-error-container/30 hover:text-error">
            <span className="material-symbols-outlined" style={{ fontSize: 14 }}>delete</span>
            Clear all
          </button>
        </div>

        <div className="card overflow-hidden">
          <div className="grid grid-cols-12 px-4 py-2.5 border-b border-outline-variant">
            <span className="col-span-8 sm:col-span-5 section-label">Prompt</span>
            <span className="hidden sm:block col-span-2 section-label">Category</span>
            <span className="hidden sm:block col-span-2 section-label">Model</span>
            <span className="hidden sm:block col-span-2 section-label text-right">Tokens</span>
            <span className="col-span-4 sm:col-span-1 section-label text-right">Time</span>
          </div>

          {history.map((h, i) => (
            <div
              key={i}
              className="grid grid-cols-12 px-4 py-3 border-b border-outline-variant last:border-0 hover:bg-surface-container-high transition-colors items-center group"
            >
              <div className="col-span-8 sm:col-span-5 pr-4 min-w-0">
                <p className="text-sm font-medium text-on-surface group-hover:text-primary transition-colors truncate">
                  {h.title}
                </p>
                <div className="flex gap-1.5 mt-0.5 sm:hidden">
                  <span className="text-[9px] text-on-surface-variant bg-surface-container px-1 rounded">{h.category}</span>
                  <span className="text-[9px] text-on-surface-variant font-mono">{h.model}</span>
                </div>
              </div>
              <div className="hidden sm:block col-span-2">
                <span className="tag">{h.category}</span>
              </div>
              <div className="hidden sm:block col-span-2 text-xs text-on-surface-variant">{h.model}</div>
              <div className="hidden sm:block col-span-2 text-xs text-on-surface-variant text-right">{h.tokens.toLocaleString()}</div>
              <div className="col-span-4 sm:col-span-1 text-xs text-on-surface-variant text-right whitespace-nowrap">{h.time}</div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
