import DashboardLayout from "@/components/layout/DashboardLayout";

export default function UseCasesPage() {
  const industries = [
    {
      id: "software",
      title: "Software Engineering",
      icon: "terminal",
      description: "Accelerate development cycles, automate PR reviews, and generate complex architectural templates.",
      cases: [
        { title: "Legacy Code Translation", desc: "Convert outdated Fortran or COBOL systems into modern Go or Rust architectures." },
        { title: "Automated Test Generation", desc: "Generate exhaustive unit and integration tests based on functional requirements." },
        { title: "Security Vulnerability Scanning", desc: "Static code analysis to identify potential SQL injection or XSS flaws." }
      ]
    },
    {
      id: "marketing",
      title: "Marketing & SEO",
      icon: "campaign",
      description: "Generate high-converting copy, perform sentiment analysis at scale, and automate content calendars.",
      cases: [
        { title: "A/B Test Copy Variation", desc: "Generate 50 distinct hooks for a Facebook ad campaign targeting Gen Z." },
        { title: "Semantic SEO Clusters", desc: "Map out an entire topic cluster and generate optimized article outlines." },
        { title: "Brand Voice Imitation", desc: "Train a persona prompt on existing brand guidelines to ensure consistent tone." }
      ]
    },
    {
      id: "research",
      title: "Academic Research",
      icon: "science",
      description: "Synthesize massive datasets, format citations automatically, and summarize complex papers.",
      cases: [
        { title: "Literature Review Synthesis", desc: "Summarize findings from 20 related papers and highlight contradictions." },
        { title: "Data Extraction via JSON", desc: "Extract specific metrics from unstructured clinical trial PDFs into clean JSON." },
        { title: "Grant Proposal Drafting", desc: "Structure academic arguments according to specific grant body requirements." }
      ]
    },
    {
      id: "art",
      title: "Digital Art & Design",
      icon: "palette",
      description: "Architect precise prompts for Midjourney, DALL-E, and Stable Diffusion to maintain visual consistency.",
      cases: [
        { title: "Character Turnarounds", desc: "Generate consistent character sheets from multiple angles for 3D modeling." },
        { title: "UI/UX Concept Ideation", desc: "Describe complex interface layouts to generate rapid wireframe moodboards." },
        { title: "Cinematic Storyboarding", desc: "Maintain lighting and lens consistency across a series of narrative frames." }
      ]
    }
  ];

  return (
    <DashboardLayout>
      <div className="p-6 max-w-6xl mx-auto space-y-10">
        <div>
          <h2 className="text-lg font-semibold text-on-surface">Use Cases</h2>
          <p className="text-sm text-on-surface-variant mt-0.5">Explore real-world prompt engineering applications and architectural blueprints.</p>
        </div>

        <div className="space-y-12">
          {industries.map((industry) => (
            <div key={industry.id} className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-10 border-b border-outline-variant last:border-b-0 last:pb-0">
              {/* Left Column (Industry details) */}
              <div className="lg:col-span-4 space-y-4">
                <div className="w-10 h-10 rounded bg-surface-container border border-outline-variant flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined text-lg">{industry.icon}</span>
                </div>
                <div>
                  <h3 className="text-base font-semibold text-on-surface">{industry.title}</h3>
                  <p className="text-xs text-on-surface-variant leading-relaxed mt-1">{industry.description}</p>
                </div>
                <button className="text-2xs font-semibold text-primary uppercase tracking-wider flex items-center gap-1 hover:text-primary-container transition-colors">
                  View Recipes
                  <span className="material-symbols-outlined text-xs">arrow_forward</span>
                </button>
              </div>

              {/* Right Column (Use cases grid) */}
              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {industry.cases.map((useCase, idx) => (
                  <div key={idx} className="card p-4 hover:border-primary/30 transition-colors flex flex-col justify-between">
                    <div>
                      <h4 className="text-xs font-semibold text-on-surface mb-1.5">{useCase.title}</h4>
                      <p className="text-2xs text-on-surface-variant leading-relaxed">{useCase.desc}</p>
                    </div>
                    <div className="flex items-center justify-between border-t border-outline-variant/60 pt-3 mt-4">
                      <span className="tag">Blueprint</span>
                      <span className="material-symbols-outlined text-on-surface-variant text-xs">east</span>
                    </div>
                  </div>
                ))}
                
                {/* Explore more */}
                <div className="card p-4 flex flex-col items-center justify-center text-center bg-surface-container-high/20 border-dashed border-outline hover:bg-surface-container-high/40 transition-colors cursor-pointer">
                  <span className="material-symbols-outlined text-on-surface-variant text-base mb-1">grid_view</span>
                  <span className="text-2xs font-semibold text-on-surface-variant">Explore 50+ More</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}