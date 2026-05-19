"use client";

import DashboardLayout from "@/components/layout/DashboardLayout";
import { useState } from "react";

export default function PromptAnalyzerPage() {
  const [prompt, setPrompt] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState("");

  const handleAnalyze = async () => {
    if (!prompt.trim()) return;
    setIsAnalyzing(true);
    setError("");
    
    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });
      const data = await response.json();
      
      if (!response.ok) throw new Error(data.error || "Analysis failed");
      setResult(data.result);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="p-6 max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-lg font-semibold text-on-surface">Prompt Analyzer</h2>
            <p className="text-sm text-on-surface-variant mt-0.5">Evaluate and score AI instructions across key quality metrics.</p>
          </div>
          <div className="flex items-center gap-1 bg-surface-container p-1 rounded-lg border border-outline-variant">
            <button className="px-3 py-1.5 text-xs font-medium bg-surface-container-high text-on-surface rounded-md">Analysis</button>
            <button className="px-3 py-1.5 text-xs font-medium text-on-surface-variant hover:text-on-surface transition-colors">Tokenizer</button>
            <button className="px-3 py-1.5 text-xs font-medium text-on-surface-variant hover:text-on-surface transition-colors">Compare</button>
          </div>
        </div>

        {error && (
          <div className="mb-6 px-4 py-3 rounded-md bg-error-container border border-error/20 text-sm text-error">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Input Panel */}
          <div className="lg:col-span-8 space-y-4">
            <div className="card p-4 flex flex-col min-h-[400px]">
              <div className="flex items-center justify-between mb-3">
                <span className="section-label">Input Prompt</span>
                <div className="flex items-center gap-3 text-2xs text-on-surface-variant">
                  <span>GPT-4o</span>
                  <span className="dot">·</span>
                  <span>~{Math.round(prompt.length / 4)} tokens</span>
                </div>
              </div>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                className="input-base flex-1 min-h-[280px] text-sm leading-relaxed resize-none p-3 mb-4"
                placeholder="Paste your prompt here to evaluate clarity, structure, and constraints..."
              />
              <div className="flex items-center justify-between">
                <span className="text-2xs text-on-surface-variant">{prompt.length} / 2000 chars</span>
                <button
                  onClick={handleAnalyze}
                  disabled={isAnalyzing || !prompt.trim()}
                  className="btn-primary text-xs"
                >
                  {isAnalyzing ? (
                    <>
                      <span className="material-symbols-outlined animate-spin text-sm">sync</span>
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <span className="material-symbols-outlined text-sm">bolt</span>
                      Analyze Prompt
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Dynamic Results Accordions */}
            {result && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Issues */}
                <div className="card overflow-hidden">
                  <div className="px-4 py-2.5 border-b border-outline-variant bg-surface-container-high/40 flex items-center gap-2">
                    <span className="material-symbols-outlined text-error text-sm">report</span>
                    <span className="section-label">Identified Issues</span>
                  </div>
                  <div className="divide-y divide-outline-variant/60">
                    {result.issues.length === 0 ? (
                      <p className="text-xs text-on-surface-variant p-4 text-center">No issues detected.</p>
                    ) : (
                      result.issues.map((issue: any, idx: number) => (
                        <div key={idx} className="p-4 hover:bg-surface-container-high/20 transition-colors">
                          <div className="flex justify-between items-center mb-1">
                            <span className="text-xs font-semibold text-on-surface">{issue.title}</span>
                            <span className={`text-[10px] font-semibold px-2 py-0.5 rounded ${
                              issue.severity === 'CRITICAL' ? 'bg-error-container text-error border border-error/15' : 'bg-surface-container-highest text-on-surface-variant'
                            }`}>{issue.severity}</span>
                          </div>
                          <p className="text-xs text-on-surface-variant mt-1 leading-relaxed">{issue.description}</p>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                {/* Suggestions */}
                <div className="card overflow-hidden">
                  <div className="px-4 py-2.5 border-b border-outline-variant bg-surface-container-high/40 flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary text-sm">lightbulb</span>
                    <span className="section-label">Optimization Tips</span>
                  </div>
                  <div className="divide-y divide-outline-variant/60">
                    {result.suggestions.length === 0 ? (
                      <p className="text-xs text-on-surface-variant p-4 text-center">Prompt is fully optimized.</p>
                    ) : (
                      result.suggestions.map((suggestion: any, idx: number) => (
                        <div key={idx} className="p-4 hover:bg-surface-container-high/20 transition-colors">
                          <span className="text-xs font-semibold text-on-surface block mb-1">{suggestion.title}</span>
                          <p className="text-2xs text-on-surface-variant font-mono bg-surface-container-high/60 p-2 rounded border border-outline-variant/40 mt-1 italic">
                            Suggested: "{suggestion.example}"
                          </p>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Scoring Sidebar */}
          <div className="lg:col-span-4 space-y-4">
            <div className="card p-6 flex flex-col items-center text-center">
              <span className="section-label mb-6">Overall Strength</span>
              <div className="relative w-40 h-40 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90">
                  <circle className="text-outline-variant" cx="80" cy="80" fill="transparent" r="70" stroke="currentColor" strokeWidth="4"></circle>
                  <circle
                    className="text-primary transition-all duration-500 ease-out"
                    cx="80"
                    cy="80"
                    fill="transparent"
                    r="70"
                    stroke="currentColor"
                    strokeDasharray="439.8"
                    strokeDashoffset={result ? 439.8 - (439.8 * (result.score / 10)) : 439.8}
                    strokeLinecap="round"
                    strokeWidth="8"
                  ></circle>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-4xl font-bold text-on-surface">{result ? result.score : "—"}</span>
                  <span className="text-2xs text-primary font-semibold tracking-wider mt-1 uppercase">
                    {result ? result.label : "AWAITING"}
                  </span>
                </div>
              </div>
              <p className="text-xs text-on-surface-variant leading-relaxed mt-6">
                {result ? result.summary : "Provide prompt content and click Analyze to receive metrics and optimization details."}
              </p>
            </div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-2 gap-4">
              <div className="card p-4">
                <span className="text-2xs text-on-surface-variant font-medium">CLARITY</span>
                <p className="text-lg font-bold text-primary mt-1">{result ? `${result.clarity}%` : "—%"}</p>
              </div>
              <div className="card p-4">
                <span className="text-2xs text-on-surface-variant font-medium">CREATIVITY</span>
                <p className="text-lg font-bold text-tertiary mt-1">{result ? `${result.creativity}%` : "—%"}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}