import DashboardLayout from "@/components/layout/DashboardLayout";

export default function DocsPage() {
  return (
    <DashboardLayout>
      <div className="flex min-h-screen bg-background">
        {/* Inner Docs Nav */}
        <nav className="w-56 border-r border-outline-variant bg-surface h-[calc(100vh-56px)] overflow-y-auto sticky top-14 hidden lg:block shrink-0">
          <div className="p-4 space-y-5">
            <div>
              <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider block mb-2">Getting Started</span>
              <ul className="space-y-1 text-2xs text-on-surface-variant font-medium">
                <li><a href="#" className="text-primary block px-2 py-1 rounded hover:bg-surface-container-high/40">Introduction</a></li>
                <li><a href="#" className="block px-2 py-1 rounded hover:bg-surface-container-high/40 hover:text-on-surface">Quickstart Guide</a></li>
                <li><a href="#" className="block px-2 py-1 rounded hover:bg-surface-container-high/40 hover:text-on-surface">Core Concepts</a></li>
              </ul>
            </div>
            
            <div>
              <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider block mb-2">The Arsenal</span>
              <ul className="space-y-1 text-2xs text-on-surface-variant font-medium">
                <li><a href="#" className="block px-2 py-1 rounded hover:bg-surface-container-high/40 hover:text-on-surface">Prompt Enhancer</a></li>
                <li><a href="#" className="block px-2 py-1 rounded hover:bg-surface-container-high/40 hover:text-on-surface">Analyzer Engine</a></li>
                <li><a href="#" className="block px-2 py-1 rounded hover:bg-surface-container-high/40 hover:text-on-surface">A/B Testing</a></li>
              </ul>
            </div>
            
            <div>
              <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider block mb-2">API Reference</span>
              <ul className="space-y-1 text-2xs text-on-surface-variant font-medium">
                <li><a href="#" className="block px-2 py-1 rounded hover:bg-surface-container-high/40 hover:text-on-surface">Authentication</a></li>
                <li><a href="#" className="block px-2 py-1 rounded hover:bg-surface-container-high/40 hover:text-on-surface">Endpoints</a></li>
                <li><a href="#" className="block px-2 py-1 rounded hover:bg-surface-container-high/40 hover:text-on-surface">Rate Limits</a></li>
              </ul>
            </div>
          </div>
        </nav>

        {/* Docs Content */}
        <div className="flex-1 max-w-3xl p-6 lg:p-8">
          <div className="flex items-center gap-1.5 text-2xs text-on-surface-variant font-medium uppercase mb-4">
            <span>Docs</span>
            <span className="material-symbols-outlined text-[12px]">chevron_right</span>
            <span>Getting Started</span>
            <span className="material-symbols-outlined text-[12px]">chevron_right</span>
            <span className="text-primary font-semibold">Introduction</span>
          </div>

          <h2 className="text-xl font-semibold text-on-surface mb-3">Introduction</h2>
          <p className="text-sm text-on-surface-variant leading-relaxed mb-6 pb-6 border-b border-outline-variant">
            LearnPrompt is an enterprise-grade infrastructure platform for prompt engineers. It provides the tools necessary to construct, validate, and deploy deterministic prompts to large language models.
          </p>

          <div className="space-y-6 text-sm text-on-surface-variant leading-relaxed">
            <div>
              <h3 className="text-base font-semibold text-on-surface mb-2">Why Architecture Matters</h3>
              <p>
                As LLMs become more integrated into production pipelines, the need for <strong>deterministic output</strong> grows. A simple zero-shot prompt may work for a quick chat, but it will fail at scale. We provide the "Arsenal"—a suite of tools designed to force structure onto stochastic models.
              </p>
            </div>

            <div className="card p-4 bg-primary-container/10 border-primary/20 flex gap-3 items-start">
              <span className="material-symbols-outlined text-primary text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>tips_and_updates</span>
              <div>
                <h4 className="text-xs font-semibold text-primary mb-0.5">The "Alchemist" Philosophy</h4>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  We refer to expert prompt engineers as Alchemists because the process of turning raw computational power (the base model) into refined, highly specific output (the gold) requires a mix of scientific rigor and creative intuition.
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-base font-semibold text-on-surface mb-3">Core Workflows</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="card p-4">
                  <span className="material-symbols-outlined text-primary text-base mb-2">construction</span>
                  <h4 className="text-xs font-semibold text-on-surface mb-1">1. Construction</h4>
                  <p className="text-2xs text-on-surface-variant leading-relaxed">Build prompts using the Prompt Lab and Templates. Utilize variable injection and system personas.</p>
                </div>
                <div className="card p-4">
                  <span className="material-symbols-outlined text-primary text-base mb-2">analytics</span>
                  <h4 className="text-xs font-semibold text-on-surface mb-1">2. Validation</h4>
                  <p className="text-2xs text-on-surface-variant leading-relaxed">Run prompts through the Analyzer Engine to detect logical fallacies or token bloat before deployment.</p>
                </div>
                <div className="card p-4">
                  <span className="material-symbols-outlined text-primary text-base mb-2">rocket_launch</span>
                  <h4 className="text-xs font-semibold text-on-surface mb-1">3. Deployment</h4>
                  <p className="text-2xs text-on-surface-variant leading-relaxed">Publish your architectures to the Global Network or monetize them via the Premium Marketplace.</p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-base font-semibold text-on-surface mb-2">API Integration</h3>
              <p className="mb-3">
                You can fetch your published prompts programmatically using our REST API. You will need an API key generated from your Profile Settings.
              </p>
              
              <div className="code-block font-mono text-2xs p-0 overflow-hidden">
                <div className="flex items-center justify-between px-4 py-2 border-b border-outline-variant bg-surface-container-high/40">
                  <span className="font-semibold text-on-surface-variant uppercase tracking-wider">cURL Request</span>
                  <button className="text-on-surface-variant hover:text-primary transition-colors">
                    <span className="material-symbols-outlined text-xs">content_copy</span>
                  </button>
                </div>
                <pre className="p-4 overflow-x-auto text-on-surface/80">
                  {`curl -X GET https://api.learnprompt.com/v1/architectures/req_123 \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json"`}
                </pre>
              </div>
            </div>
          </div>
          
          <div className="mt-10 pt-6 border-t border-outline-variant flex justify-between items-center">
            <span className="text-2xs text-on-surface-variant font-medium">Was this page helpful?</span>
            <div className="flex gap-2">
              <button className="btn-ghost text-2xs py-1.5 px-3 flex items-center gap-1.5">
                <span className="material-symbols-outlined text-xs">thumb_up</span> Yes
              </button>
              <button className="btn-ghost text-2xs py-1.5 px-3 flex items-center gap-1.5">
                <span className="material-symbols-outlined text-xs">thumb_down</span> No
              </button>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}