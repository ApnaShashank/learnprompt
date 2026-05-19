import DashboardLayout from "@/components/layout/DashboardLayout";
import Link from "next/link";

const courses = [
  {
    title: "Foundations of Prompt Engineering",
    desc: "Learn the core principles of writing effective prompts across GPT-4, Claude, and Gemini.",
    lessons: 12, level: "Beginner", duration: "3h 20m",
  },
  {
    title: "Zero-Shot & Few-Shot Techniques",
    desc: "Master the art of zero-shot reasoning and building robust few-shot templates.",
    lessons: 8, level: "Intermediate", duration: "2h 10m",
  },
  {
    title: "Chain-of-Thought Prompting",
    desc: "Step-by-step reasoning frameworks that dramatically improve model accuracy on complex tasks.",
    lessons: 10, level: "Intermediate", duration: "2h 45m",
  },
  {
    title: "System Prompt Architecture",
    desc: "Design sophisticated system-level instructions for multi-turn conversational agents.",
    lessons: 14, level: "Advanced", duration: "4h 15m",
  },
  {
    title: "Prompt Security & Red Teaming",
    desc: "Understand injection attacks, jailbreaks, and how to harden your prompts against adversarial inputs.",
    lessons: 9, level: "Advanced", duration: "3h 00m",
  },
  {
    title: "Multimodal Prompt Design",
    desc: "Craft prompts for image, audio, and video generation models with cinematic precision.",
    lessons: 11, level: "Intermediate", duration: "3h 30m",
  },
];

const levelColor: Record<string, string> = {
  Beginner: "text-emerald-400",
  Intermediate: "text-amber-400",
  Advanced: "text-rose-400",
};

export default function LearnPage() {
  return (
    <DashboardLayout>
      <div className="p-6 max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-lg font-semibold text-on-surface">Academy</h2>
            <p className="text-sm text-on-surface-variant mt-0.5">Structured learning paths for prompt engineers</p>
          </div>
        </div>

        {/* Progress banner */}
        <div className="card p-5 mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex-1">
            <p className="text-sm font-semibold text-on-surface mb-1">Your progress</p>
            <p className="text-xs text-on-surface-variant">Foundations of Prompt Engineering — Lesson 4 of 12</p>
            <div className="mt-3 h-1.5 bg-outline-variant rounded-full overflow-hidden">
              <div className="h-full bg-primary rounded-full" style={{ width: "33%" }} />
            </div>
          </div>
          <Link href="/tools/enhancer" className="btn-primary text-sm shrink-0">
            Continue
          </Link>
        </div>

        {/* Courses */}
        <p className="section-label mb-4">All courses</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {courses.map((c) => (
            <div key={c.title} className="card p-5 flex flex-col hover:border-primary/30 transition-colors group">
              <div className="flex items-center gap-2 mb-3">
                <span className={`text-2xs font-semibold ${levelColor[c.level]}`}>{c.level}</span>
                <span className="dot">·</span>
                <span className="text-2xs text-on-surface-variant">{c.duration}</span>
                <span className="dot">·</span>
                <span className="text-2xs text-on-surface-variant">{c.lessons} lessons</span>
              </div>
              <h3 className="text-sm font-semibold text-on-surface group-hover:text-primary transition-colors mb-2 flex-1">
                {c.title}
              </h3>
              <p className="text-xs text-on-surface-variant leading-relaxed line-clamp-2 mb-4">{c.desc}</p>
              <button className="btn-ghost text-xs w-full justify-center">Start course</button>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}