"use client";

import DashboardLayout from "@/components/layout/DashboardLayout";
import { useState } from "react";

export default function PromptClinicPage() {
  const [prompt, setPrompt] = useState("");
  const [issue, setIssue] = useState("");
  const [isDiagnosing, setIsDiagnosing] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState("");

  const handleDiagnose = async () => {
    if (!prompt.trim()) return;
    setIsDiagnosing(true);
    setError("");
    
    try {
      const response = await fetch("/api/clinic", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt, issue }),
      });
      const data = await response.json();
      
      if (!response.ok) throw new Error(data.error || "Diagnosis failed");
      setResult(data.result);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsDiagnosing(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="p-6 max-w-5xl mx-auto">
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-on-surface">Prompt Clinic</h2>
          <p className="text-sm text-on-surface-variant mt-0.5">Diagnose and resolve common flaws in failing prompt formulas.</p>
        </div>

        {/* Diagnostic workspace */}
        <div className="card p-6 mb-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Submission form */}
          <div className="space-y-4">
            <span className="section-label">Diagnostic Request</span>
            {error && (
              <div className="px-3 py-2 rounded bg-error-container border border-error/20 text-xs text-error">
                {error}
              </div>
            )}
            <div>
              <label className="block text-2xs font-semibold text-on-surface-variant mb-1.5 uppercase">
                Failing Prompt
              </label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                className="input-base min-h-[140px] text-xs resize-none"
                placeholder="Paste the prompt that isn't producing the expected outputs..."
              />
            </div>
            <div>
              <label className="block text-2xs font-semibold text-on-surface-variant mb-1.5 uppercase">
                Desired Outcome / Issue (Optional)
              </label>
              <input
                value={issue}
                onChange={(e) => setIssue(e.target.value)}
                type="text"
                className="input-base text-xs"
                placeholder="e.g. Too robotic, outputs incorrect formatting..."
              />
            </div>
            <button
              onClick={handleDiagnose}
              disabled={isDiagnosing || !prompt.trim()}
              className="btn-primary w-full justify-center text-xs py-2 disabled:opacity-40"
            >
              {isDiagnosing ? (
                <>
                  <span className="material-symbols-outlined animate-spin text-sm">sync</span>
                  Diagnosing...
                </>
              ) : (
                <>
                  <span className="material-symbols-outlined text-sm">medical_services</span>
                  Diagnose & Fix
                </>
              )}
            </button>
          </div>

          {/* Results */}
          <div className="border-t lg:border-t-0 lg:border-l border-outline-variant/60 pt-6 lg:pt-0 lg:pl-6 flex flex-col justify-center">
            {!result && !isDiagnosing ? (
              <div className="text-center opacity-40 py-10">
                <span className="material-symbols-outlined text-4xl mb-2 text-on-surface-variant">healing</span>
                <p className="text-sm font-semibold">Clinic Offline</p>
                <p className="text-xs text-on-surface-variant max-w-xs mx-auto mt-1">
                  Submit a failing prompt to see the alchemical diagnosis and target solution.
                </p>
              </div>
            ) : isDiagnosing ? (
              <div className="text-center py-10">
                <div className="w-8 h-8 border-2 border-outline border-t-primary rounded-full animate-spin mx-auto mb-3" />
                <p className="text-xs text-on-surface-variant">Running diagnostic engine...</p>
              </div>
            ) : (
              result && (
                <div className="space-y-4">
                  {/* Diagnosis */}
                  <div className="p-4 rounded border border-error/20 bg-error-container/20">
                    <span className="text-2xs font-bold text-error uppercase block mb-2">Diagnosis</span>
                    <ul className="space-y-2">
                      {result.diagnosis.map((d: any, idx: number) => (
                        <li key={idx} className="text-xs text-on-surface-variant leading-relaxed">
                          <strong className="text-on-surface">{d.flaw}</strong>: {d.explanation}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Fixed Prompt */}
                  <div className="p-4 rounded border border-primary/20 bg-primary-container/20 relative group">
                    <span className="text-2xs font-bold text-primary uppercase block mb-2">Optimized Blueprint</span>
                    <p className="text-xs text-on-surface bg-surface-container p-3 rounded border border-outline-variant font-mono whitespace-pre-wrap">
                      {result.fixedPrompt}
                    </p>
                    <button
                      onClick={() => navigator.clipboard.writeText(result.fixedPrompt)}
                      className="absolute top-3 right-3 p-1 rounded bg-surface-container border border-outline-variant text-on-surface-variant hover:text-primary transition-colors opacity-0 group-hover:opacity-100"
                      title="Copy"
                    >
                      <span className="material-symbols-outlined text-xs">content_copy</span>
                    </button>
                    <p className="text-2xs text-on-surface-variant mt-2 italic leading-relaxed">
                      {result.explanation}
                    </p>
                  </div>
                </div>
              )
            )}
          </div>
        </div>

        {/* Case Studies */}
        <h3 className="section-label mb-4 block">Case Studies</h3>
        <div className="space-y-6">
          {/* Study 1 */}
          <div className="card overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-outline-variant/60">
              {/* Flawed */}
              <div className="p-5">
                <span className="text-2xs font-bold text-error uppercase block mb-3">Flawed Formula</span>
                <p className="text-xs text-on-surface-variant bg-surface-container p-3 rounded italic">
                  "A picture of a dog in a park."
                </p>
                <ul className="mt-3 space-y-1.5 text-2xs text-on-surface-variant">
                  <li className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-error" style={{ fontSize: 14 }}>close</span>
                    Vague instructions lacking key parameters.
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-error" style={{ fontSize: 14 }}>close</span>
                    No camera lens, lighting or styling direction.
                  </li>
                </ul>
              </div>

              {/* Fixed */}
              <div className="p-5 bg-surface-container-high/20">
                <span className="text-2xs font-bold text-primary uppercase block mb-3">Transmuted Blueprint</span>
                <p className="text-xs text-on-surface bg-surface-container p-3 rounded font-medium">
                  "Cinematic close-up of a <span className="text-primary">majestic Golden Retriever</span> running through a <span className="text-primary">sun-drenched misty meadow</span>, soft morning glow, <span className="text-primary">85mm lens</span>, hyper-realistic, volumetric lighting."
                </p>
                <div className="mt-4 flex gap-2">
                  <button className="btn-primary text-2xs py-1.5 px-3">Use inside lab</button>
                  <button
                    onClick={() => navigator.clipboard.writeText("Cinematic close-up of a majestic Golden Retriever running through a sun-drenched misty meadow, soft morning glow, 85mm lens, hyper-realistic, volumetric lighting.")}
                    className="btn-ghost text-2xs py-1.5 px-3"
                  >
                    Copy
                  </button>
                </div>
              </div>
            </div>
            <div className="p-5 border-t border-outline-variant/60 bg-surface-container-high/40">
              <span className="text-2xs font-bold text-primary uppercase block mb-1">Alchemy Insight</span>
              <p className="text-xs text-on-surface-variant leading-relaxed">
                By exchanging raw descriptions for technical variables (e.g. breed type, exact lighting, specific lens length), the rendering engine receives target constraints that eliminate randomness.
              </p>
            </div>
          </div>

          {/* Study 2 */}
          <div className="card overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-outline-variant/60">
              {/* Flawed */}
              <div className="p-5">
                <span className="text-2xs font-bold text-error uppercase block mb-3">Flawed Formula</span>
                <p className="text-xs text-on-surface-variant bg-surface-container p-3 rounded italic">
                  "A futuristic city with flying cars."
                </p>
                <ul className="mt-3 space-y-1.5 text-2xs text-on-surface-variant">
                  <li className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-error" style={{ fontSize: 14 }}>close</span>
                    Cliche topic lacking unique stylistic flavor.
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-error" style={{ fontSize: 14 }}>close</span>
                    No depth coordinates or defined camera framing.
                  </li>
                </ul>
              </div>

              {/* Fixed */}
              <div className="p-5 bg-surface-container-high/20">
                <span className="text-2xs font-bold text-primary uppercase block mb-3">Transmuted Blueprint</span>
                <p className="text-xs text-on-surface bg-surface-container p-3 rounded font-medium">
                  "Cyberpunk cityscape, <span className="text-primary">isometric view</span>, neon-drenched skyscrapers in <span className="text-primary">obsidian and violet</span>, rain-slicked streets reflecting holographic signage, <span className="text-primary">Syd Mead aesthetic</span>, Unreal Engine 5 render."
                </p>
                <div className="mt-4 flex gap-2">
                  <button className="btn-primary text-2xs py-1.5 px-3">Use inside lab</button>
                  <button
                    onClick={() => navigator.clipboard.writeText("Cyberpunk cityscape, isometric view, neon-drenched skyscrapers in obsidian and violet, rain-slicked streets reflecting holographic signage, Syd Mead aesthetic, Unreal Engine 5 render.")}
                    className="btn-ghost text-2xs py-1.5 px-3"
                  >
                    Copy
                  </button>
                </div>
              </div>
            </div>
            <div className="p-5 border-t border-outline-variant/60 bg-surface-container-high/40">
              <span className="text-2xs font-bold text-primary uppercase block mb-1">Alchemy Insight</span>
              <p className="text-xs text-on-surface-variant leading-relaxed">
                Adding geometric anchors (like "isometric view") and chromatic rules (limiting palette to "obsidian and violet") forces visual consistency and eliminates chaotic generation outputs.
              </p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}