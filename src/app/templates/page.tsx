import DashboardLayout from "@/components/layout/DashboardLayout";
import Link from "next/link";

const templates = [
  { title: "Cold Email Wizard", category: "Sales", uses: "12.4k", desc: "Generate personalized cold emails with dynamic insertion for prospect name, pain point, and CTA." },
  { title: "Code Review Bot", category: "Coding", uses: "8.9k", desc: "Review pull request diffs for security, performance, and readability with senior-engineer-level commentary." },
  { title: "Data Analyst AI", category: "Analytics", uses: "7.2k", desc: "Analyze structured data, identify trends, and generate executive summaries in plain English." },
  { title: "Blog Post Architect", category: "Writing", uses: "6.8k", desc: "Scaffold complete long-form blog posts from a single topic sentence, complete with SEO structure." },
  { title: "Lesson Plan Generator", category: "Education", uses: "5.3k", desc: "Generate detailed lesson plans for any subject, age group, and curriculum standard." },
  { title: "Product Feedback Summarizer", category: "Product", uses: "4.7k", desc: "Distill hundreds of user reviews into actionable insights, sentiment scores, and feature requests." },
  { title: "Interview Prep Coach", category: "Career", uses: "4.1k", desc: "Simulate technical and behavioral interviews for any role, with real-time feedback." },
  { title: "API Documentation Writer", category: "Coding", uses: "3.8k", desc: "Auto-generate clean, developer-friendly API documentation from code snippets or specs." },
  { title: "Legal Brief Simplifier", category: "Legal", uses: "3.2k", desc: "Translate complex legal language into plain English for non-expert audiences." },
];

const categories = ["All", "Coding", "Writing", "Sales", "Analytics", "Education", "Product", "Career", "Legal"];

export default function TemplatesPage() {
  return (
    <DashboardLayout>
      <div className="p-6 max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-semibold text-on-surface">Templates</h2>
            <p className="text-sm text-on-surface-variant mt-0.5">Production-ready prompt blueprints</p>
          </div>
          <Link href="/publish" className="btn-primary text-sm">
            <span className="material-symbols-outlined" style={{ fontSize: 14 }}>add</span>
            Submit template
          </Link>
        </div>

        {/* Filter */}
        <div className="flex gap-2 mb-6 overflow-x-auto no-scrollbar">
          {categories.map((c) => (
            <button
              key={c}
              className={`shrink-0 px-3 py-1.5 rounded-md text-xs font-medium border transition-colors ${
                c === "All"
                  ? "bg-primary text-on-primary border-primary"
                  : "border-outline-variant text-on-surface-variant hover:border-outline hover:text-on-surface"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {templates.map((t) => (
            <div key={t.title} className="card p-5 flex flex-col group hover:border-primary/30 transition-colors">
              <div className="flex items-center gap-2 mb-3">
                <span className="tag">{t.category}</span>
                <span className="text-2xs text-on-surface-variant ml-auto">{t.uses} uses</span>
              </div>
              <h3 className="text-sm font-semibold text-on-surface group-hover:text-primary transition-colors mb-2">
                {t.title}
              </h3>
              <p className="text-xs text-on-surface-variant leading-relaxed line-clamp-2 flex-1 mb-4">{t.desc}</p>
              <div className="flex gap-2">
                <button className="btn-primary text-xs flex-1 justify-center py-1.5">Use template</button>
                <button className="btn-ghost text-xs px-2.5 py-1.5">
                  <span className="material-symbols-outlined" style={{ fontSize: 14 }}>fork_right</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}