"use client";

import DashboardLayout from "@/components/layout/DashboardLayout";
import { useState } from "react";

export default function SmartPromptGeneratorPage() {
  const [topic, setTopic] = useState("");
  const [style, setStyle] = useState("Cinematic");
  const [mood, setMood] = useState("Ethereal");
  const [attributes, setAttributes] = useState<string[]>([]);
  
  const [result, setResult] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState("");

  const toggleAttribute = (attr: string) => {
    setAttributes(prev => 
      prev.includes(attr) ? prev.filter(a => a !== attr) : [...prev, attr]
    );
  };

  const handleGenerate = async () => {
    if (!topic.trim()) return;
    setIsGenerating(true);
    setError("");
    
    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic, style, mood, attributes }),
      });
      const data = await response.json();
      
      if (!response.ok) throw new Error(data.error || "Generation failed");
      setResult(data.result);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsGenerating(false);
    }
  };

  const copyToClipboard = () => {
    if (result) {
      navigator.clipboard.writeText(result);
      
      const n = document.createElement("div");
      n.className = "fixed bottom-6 right-6 z-50 bg-surface-container-highest border border-outline text-on-surface text-xs font-medium px-4 py-2.5 rounded shadow-xl";
      n.innerText = "Copied to clipboard";
      document.body.appendChild(n);
      setTimeout(() => n.remove(), 2000);
    }
  };

  return (
    <DashboardLayout>
      <div className="p-6 max-w-6xl mx-auto">
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-on-surface">Smart Generator</h2>
          <p className="text-sm text-on-surface-variant mt-0.5">Input your core vision and synthesize custom alchemical formulas.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Config column */}
          <div className="lg:col-span-5 space-y-4">
            <div className="card p-5 space-y-4">
              <span className="section-label">Configuration</span>
              {error && (
                <div className="px-3 py-2 rounded bg-error-container border border-error/20 text-xs text-error">
                  {error}
                </div>
              )}
              <div>
                <label className="block text-2xs font-semibold text-on-surface-variant mb-1.5 uppercase">
                  Core Topic
                </label>
                <input
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="input-base text-xs py-2"
                  placeholder="e.g. Cyberpunk Cityscape"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-2xs font-semibold text-on-surface-variant mb-1.5 uppercase">
                    Style
                  </label>
                  <select
                    value={style}
                    onChange={(e) => setStyle(e.target.value)}
                    className="input-base text-xs py-2"
                  >
                    <option>Cinematic</option>
                    <option>Anime</option>
                    <option>Photorealistic</option>
                    <option>Digital Art</option>
                    <option>Oil Painting</option>
                  </select>
                </div>
                <div>
                  <label className="block text-2xs font-semibold text-on-surface-variant mb-1.5 uppercase">
                    Mood
                  </label>
                  <select
                    value={mood}
                    onChange={(e) => setMood(e.target.value)}
                    className="input-base text-xs py-2"
                  >
                    <option>Ethereal</option>
                    <option>Grim</option>
                    <option>Energetic</option>
                    <option>Melancholic</option>
                    <option>Whimsical</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-2xs font-semibold text-on-surface-variant mb-1.5 uppercase">
                  Parameters
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {["Ray Tracing", "Volumetric Lighting", "Hyper-detail"].map(attr => (
                    <button
                      key={attr}
                      onClick={() => toggleAttribute(attr)}
                      className={`px-2.5 py-1 rounded text-2xs font-medium border transition-colors ${
                        attributes.includes(attr)
                          ? "bg-primary border-primary text-on-primary"
                          : "bg-surface-container border-outline-variant text-on-surface-variant hover:border-outline hover:text-on-surface"
                      }`}
                    >
                      {attr}
                    </button>
                  ))}
                </div>
              </div>
              <button
                onClick={handleGenerate}
                disabled={isGenerating || !topic.trim()}
                className="btn-primary w-full justify-center text-xs py-2.5 disabled:opacity-40"
              >
                {isGenerating ? (
                  <>
                    <span className="material-symbols-outlined animate-spin text-sm">sync</span>
                    Synthesizing...
                  </>
                ) : (
                  <>
                    <span className="material-symbols-outlined text-sm">auto_awesome</span>
                    Generate Prompt
                  </>
                )}
              </button>
            </div>

            <div className="card p-4 flex gap-3 items-start bg-primary-container/10">
              <span className="material-symbols-outlined text-primary text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>tips_and_updates</span>
              <div>
                <span className="text-2xs font-bold text-primary uppercase block">Insight</span>
                <p className="text-2xs text-on-surface-variant mt-0.5 leading-relaxed">
                  Combine "Grim" mood with "Oil Painting" style for deeply textured gothic themes.
                </p>
              </div>
            </div>
          </div>

          {/* Output column */}
          <div className="lg:col-span-7 space-y-4">
            <div className="card overflow-hidden flex flex-col min-h-[420px]">
              {/* Decorative header */}
              <div className="h-32 bg-surface-container relative overflow-hidden shrink-0">
                <img
                  alt="Alchemy Output"
                  className="w-full h-full object-cover opacity-20 mix-blend-luminosity"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuA0cxUDUbT4__ekLwkafAJjxlAn9RuMXD4S-8lZxtfNcjzyyk_BhpBr3vsEifxgtR4YbfJdkVeqNyAZwQB-9PgoLNz2aezkyq_Bz6smCRknRDjtpU7jlGfwvpnMDYCpsJxlfwgvjR3CCK4cZyFtzR_6JUnaId8F6kxnAJo4Juu-G9mCr7CihYkYgui2CCPTIC-cSBN5hpeh6TWVELVKRTpp2vTRKeocI4h-una1Vt-g0wqlFx3l_NbTcU_7Cq425RQ8092tTSfnyP96"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
                <div className="absolute bottom-4 left-5">
                  <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-primary/10 border border-primary/20 text-primary text-[10px] font-bold uppercase tracking-wider mb-1">
                    {isGenerating ? "Synthesizing" : result ? "Complete" : "Ready"}
                  </div>
                  <h3 className="text-sm font-semibold text-on-surface">Manifestation Output</h3>
                </div>
              </div>

              {/* Text content */}
              <div className="p-5 flex-1 flex flex-col">
                <div className="flex-1 relative min-h-[160px]">
                  {isGenerating ? (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-6 h-6 border-2 border-outline border-t-primary rounded-full animate-spin" />
                    </div>
                  ) : (
                    <textarea
                      className="w-full h-full bg-transparent border-none text-sm text-on-surface leading-relaxed resize-none outline-none font-mono"
                      readOnly
                      value={result || "Your alchemical blueprint will appear here..."}
                    />
                  )}
                </div>
                {/* Actions */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-outline-variant/60">
                  <div className="flex gap-2">
                    <button
                      onClick={copyToClipboard}
                      disabled={!result}
                      className="btn-ghost text-2xs py-1.5 px-3 disabled:opacity-40"
                    >
                      <span className="material-symbols-outlined text-xs">content_copy</span>
                      Copy
                    </button>
                    <button
                      disabled={!result}
                      className="btn-ghost text-2xs py-1.5 px-3 disabled:opacity-40"
                    >
                      <span className="material-symbols-outlined text-xs">science</span>
                      Send to Lab
                    </button>
                  </div>
                  <span className="text-[10px] text-on-surface-variant font-medium">Confidence: 98%</span>
                </div>
              </div>
            </div>

            {/* Trending formulas */}
            <div className="card overflow-hidden">
              <div className="px-4 py-2 border-b border-outline-variant">
                <span className="section-label">Trending Formulas</span>
              </div>
              <div className="divide-y divide-outline-variant/60">
                {[
                  { title: "Mythic Architect", desc: "Grand-scale fantasy settings with sharp volumetric shadows.", icon: "castle" },
                  { title: "Ethereal Portraits", desc: "Soft focal bokeh, micro skin pores, and natural key-lighting.", icon: "face_retouching_natural" },
                  { title: "Hard Sci-Fi", desc: "Industrial geometric precision, steel panel lines, and high-contrast styling.", icon: "rocket_launch" }
                ].map((f) => (
                  <div key={f.title} className="flex gap-4 p-4 hover:bg-surface-container-high/40 transition-colors">
                    <span className="material-symbols-outlined text-primary text-lg mt-0.5">{f.icon}</span>
                    <div>
                      <h4 className="text-xs font-semibold text-on-surface">{f.title}</h4>
                      <p className="text-xs text-on-surface-variant leading-relaxed mt-0.5">{f.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}