import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function ExtensionLandingPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background text-on-surface antialiased pt-16">
        {/* Hero Section */}
        <section className="relative py-20 lg:py-28 border-b border-outline-variant">
          <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block tag mb-4 font-semibold uppercase tracking-wider">Browser Extension</span>
              <h1 className="text-3xl lg:text-5xl font-bold tracking-tight leading-tight mb-4">
                The Alchemist's Eye: LearnPrompt everywhere
              </h1>
              <p className="text-sm lg:text-base text-on-surface-variant leading-relaxed mb-6 max-w-lg">
                Enhance, analyze, and save prompts directly within ChatGPT, Claude, and Midjourney. Your prompt engineering workspace, integrated in your browser.
              </p>
              <div className="flex flex-wrap gap-3">
                <button className="btn-primary text-sm py-2.5 px-6">
                  Install for Chrome
                </button>
                <button className="btn-ghost text-sm py-2.5 px-6">
                  Watch Demo
                </button>
              </div>
            </div>
            
            <div className="relative">
              <div className="card p-2 bg-surface-container-high/40 border border-outline-variant">
                <img
                  alt="Extension Preview"
                  className="rounded border border-outline-variant w-full object-cover aspect-[4/3] opacity-90"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuB397pxOrndPhFWvC9HDjH6T8cA4OgKy9aJH2CfbW3PoN9I6lVpcgjCWMWQpXyas1j5ENYr0hN9B8WzaKEKFkC1Mtf6o_KiuEhfL-6WJ9EtacoFAgjkRibPzsDC3l4B4gn8aWWa40DmeUbtx8nrHzg9eOZySJxgcnz5amoRFd0h1cCCDF0eyUe2rI9cFq7wY7xRw_kMCeioqayIL5_L4KIv1SwRQ8E3gJ6_HzYKD9fRa2vklNqiUqnXDXscPF2dwcu4muvIi3-RT7dV"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="py-20 bg-surface-container-low border-b border-outline-variant">
          <div className="max-w-6xl mx-auto px-6">
            <div className="mb-12">
              <h2 className="text-xl font-bold text-on-surface">Integrated Workspace Tools</h2>
              <p className="text-xs text-on-surface-variant mt-1">Directly integrated into your AI interfaces without changing your context.</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { title: "Contextual Alchemy", desc: "Enhances prompts in real-time within AI interfaces using structured frameworks.", icon: "auto_fix_high" },
                { title: "The Archive", desc: "One-click saving of your best prompts to your personal LearnPrompt cloud vault.", icon: "inventory_2" },
                { title: "Instant Analysis", desc: "Real-time prompt scoring while you type, identifying potential weak points.", icon: "analytics" },
                { title: "Cross-Platform", desc: "Seamless support across 10+ AI platforms including ChatGPT, Claude, and Midjourney.", icon: "hub" }
              ].map((f) => (
                <div key={f.title} className="card p-5 group hover:border-primary/30 transition-colors">
                  <span className="material-symbols-outlined text-primary text-lg mb-4 block" style={{ fontVariationSettings: "'FILL' 1" }}>
                    {f.icon}
                  </span>
                  <h3 className="text-sm font-semibold text-on-surface mb-2">{f.title}</h3>
                  <p className="text-xs text-on-surface-variant leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Interactive Demo Section */}
        <section className="py-20 border-b border-outline-variant">
          <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-12 gap-12 items-center">
            {/* Left Column (Demo Mockup) */}
            <div className="lg:col-span-7">
              <div className="card overflow-hidden border border-outline-variant flex flex-col aspect-video">
                {/* Browser Tab */}
                <div className="bg-surface-container-high px-4 py-2 flex items-center gap-2 border-b border-outline-variant shrink-0">
                  <div className="flex gap-1.5 shrink-0">
                    <div className="w-2.5 h-2.5 rounded-full bg-outline-variant" />
                    <div className="w-2.5 h-2.5 rounded-full bg-outline-variant" />
                    <div className="w-2.5 h-2.5 rounded-full bg-outline-variant" />
                  </div>
                  <div className="mx-auto bg-surface-container border border-outline-variant px-4 py-0.5 rounded text-[10px] text-on-surface-variant font-mono">
                    chatgpt.com
                  </div>
                </div>
                {/* Simulated Content */}
                <div className="p-6 flex-1 flex flex-col justify-end bg-[#09090b]">
                  <div className="space-y-2 mb-8">
                    <div className="h-3 bg-surface-container w-3/4 rounded-full" />
                    <div className="h-3 bg-surface-container w-1/2 rounded-full" />
                  </div>
                  <div className="p-3 bg-surface-container rounded border border-outline-variant max-w-sm ml-auto relative">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-bold text-primary uppercase tracking-wider">LearnPrompt Injector</span>
                      <span className="material-symbols-outlined text-primary text-xs" style={{ fontVariationSettings: "'FILL' 1" }}>science</span>
                    </div>
                    <div className="flex gap-2">
                      <button className="btn-primary text-[10px] py-1 px-2.5 flex items-center gap-1">
                        <span className="material-symbols-outlined text-[12px]">magic_button</span> Enhance
                      </button>
                      <button className="btn-ghost text-[10px] py-1 px-2.5 flex items-center gap-1">
                        <span className="material-symbols-outlined text-[12px]">query_stats</span> Analyze
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Right Column */}
            <div className="lg:col-span-5">
              <h2 className="text-xl font-bold mb-4">Augmented Workspace Integration</h2>
              <p className="text-xs text-on-surface-variant mb-6 leading-relaxed">
                We don't force you to change tabs. The LearnPrompt browser extension seamlessly overlays on your active AI interfaces, placing crucial prompt tools exactly where you type.
              </p>
              <ul className="space-y-4 text-xs text-on-surface-variant">
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary text-sm mt-0.5">check_circle</span>
                  <div>
                    <span className="font-semibold text-on-surface block">Native Overlay</span>
                    <span>Overlay elements blend cleanly with Claude, ChatGPT, and Midjourney text areas.</span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary text-sm mt-0.5">check_circle</span>
                  <div>
                    <span className="font-semibold text-on-surface block">Zero-Latency Scoring</span>
                    <span>Assess syntax constraints, clarity levels, and token counts on the fly.</span>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Path to Mastery */}
        <section className="py-20 bg-surface-container-low border-b border-outline-variant">
          <div className="max-w-6xl mx-auto px-6">
            <h2 className="text-xl font-bold text-center mb-12">Path to Integration</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { step: "1", title: "Add to Chrome", desc: "Download and install the extension from the Web Store in seconds." },
                { step: "2", title: "Open AI Interface", desc: "Navigate to your AI platform of choice. The extension loads automatically." },
                { step: "3", title: "Synthesize Masterfully", desc: "Click the inline alchemist buttons to format and optimize prompts instantly." }
              ].map((s) => (
                <div key={s.step} className="flex flex-col items-center text-center">
                  <div className="w-10 h-10 rounded-full border border-outline bg-surface flex items-center justify-center text-xs font-bold text-primary mb-4">
                    {s.step}
                  </div>
                  <h3 className="text-sm font-semibold text-on-surface mb-2">{s.title}</h3>
                  <p className="text-xs text-on-surface-variant leading-relaxed max-w-xs">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-24 text-center px-6">
          <div className="max-w-xl mx-auto">
            <h2 className="text-2xl font-bold mb-3">Augment Your Generation Workflow</h2>
            <p className="text-xs text-on-surface-variant mb-6 leading-relaxed">
              Join thousands of prompt architects using the browser companion to build precise, reproducible AI outputs.
            </p>
            <button className="btn-primary text-sm py-3 px-8">
              Add to Chrome — It's Free
            </button>
            <p className="mt-4 text-[10px] text-on-surface-variant flex items-center justify-center gap-1.5">
              <span className="material-symbols-outlined text-xs text-primary">verified</span> Verified secure by Chrome Web Store
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}