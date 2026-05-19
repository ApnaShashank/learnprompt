"use client";

import DashboardLayout from "@/components/layout/DashboardLayout";
import { useState } from "react";

type EnhancedResults = {
  default?: string;
  few_shot?: string;
  persona?: string;
  cot?: string;
  instructional?: string;
  json?: string;
};

export default function PromptEnhancerPage() {
  const [inputPrompt, setInputPrompt] = useState("");
  const [results, setResults] = useState<EnhancedResults>({});
  const [selectedType, setSelectedType] = useState<keyof EnhancedResults>("default");
  const [loadingStates, setLoadingStates] = useState<Record<string, boolean>>({});
  const [style, setStyle] = useState("Technical / API");
  const [detail, setDetail] = useState("85");

  const fetchType = async (type: keyof EnhancedResults, force = false) => {
    if (!inputPrompt.trim()) return;
    if (results[type] && !force) {
      setSelectedType(type);
      return;
    }

    setLoadingStates(prev => ({ ...prev, [type]: true }));
    setSelectedType(type);

    try {
      const response = await fetch("/api/enhance", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: inputPrompt, style, detail, type }),
      });
      
      const data = await response.json();
      if (data.error) throw new Error(data.error);
      
      setResults(prev => ({ ...prev, [type]: data.result }));
    } catch (error: any) {
      console.error(`Enhancement failed for ${type}:`, error);
      alert(error.message || "Something went wrong.");
    } finally {
      setLoadingStates(prev => ({ ...prev, [type]: false }));
    }
  };

  const handleEnhance = async () => {
    setResults({});
    await fetchType("default", true);
  };

  const copyToClipboard = () => {
    const text = results[selectedType];
    if (text) {
      navigator.clipboard.writeText(text);
      
      const n = document.createElement("div");
      n.className = "fixed bottom-6 right-6 z-50 bg-surface-container-highest border border-outline text-on-surface text-xs font-medium px-4 py-2.5 rounded shadow-xl";
      n.innerText = "Copied to clipboard";
      document.body.appendChild(n);
      setTimeout(() => n.remove(), 2000);
    }
  };

  const types = [
    { id: 'default', label: 'Standard', desc: 'Direct, clear enhancement of your base instructions.' },
    { id: 'few_shot', label: 'Few-Shot', desc: 'Includes logical examples to guide the AI via pattern matching.' },
    { id: 'persona', label: 'Persona', desc: 'Assigns a high-level expert identity to shift tone and depth.' },
    { id: 'cot', label: 'Chain-of-Thought', desc: 'Forces step-by-step reasoning for complex logical tasks.' },
    { id: 'instructional', label: 'Structural', desc: 'Uses XML/Markdown delimiters to isolate commands from data.' },
    { id: 'json', label: 'JSON Schema', desc: 'Strictly formats output into a valid JSON object structure.' },
  ] as const;

  return (
    <DashboardLayout>
      <div className="p-6 max-w-6xl mx-auto">
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-on-surface">Prompt Enhancer</h2>
          <p className="text-sm text-on-surface-variant mt-0.5">Transform raw inputs into production-ready instruction sets.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Controls Column */}
          <div className="lg:col-span-5 space-y-4">
            {/* Input Box */}
            <div className="card p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="section-label">Raw Instruction</span>
                <span className="text-2xs text-on-surface-variant">{inputPrompt.length} chars</span>
              </div>
              <textarea
                value={inputPrompt}
                onChange={(e) => setInputPrompt(e.target.value)}
                className="input-base min-h-[180px] text-sm leading-relaxed resize-none p-3"
                placeholder="e.g., 'Draft a marketing report comparing Q3 and Q4 stats...'"
              />
            </div>

            {/* Optimization Context */}
            <div className="card p-4">
              <span className="section-label block mb-3">Optimization Context</span>
              <div className="grid grid-cols-2 gap-2">
                {['Technical / API', 'Creative Content', 'Analytical / Logic', 'Educational / Wiki', 'Professional Email'].map((s) => (
                  <button
                    key={s}
                    onClick={() => setStyle(s)}
                    className={`text-left px-3 py-2 rounded border text-xs font-medium transition-colors ${
                      style === s
                        ? 'bg-primary text-on-primary border-primary'
                        : 'bg-surface-container-high border-outline-variant text-on-surface-variant hover:border-outline hover:text-on-surface'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Detail Intensity */}
            <div className="card p-4">
              <div className="flex justify-between items-center mb-3">
                <span className="section-label">Detail Level</span>
                <span className="tag">{detail}%</span>
              </div>
              <input
                value={detail}
                onChange={(e) => setDetail(e.target.value)}
                className="w-full h-1 bg-outline rounded appearance-none cursor-pointer accent-primary"
                max="100" min="10" type="range"
              />
              <div className="flex justify-between mt-2 text-2xs text-on-surface-variant font-medium uppercase tracking-wider">
                <span>Sparse</span>
                <span>Balanced</span>
                <span>Verbose</span>
              </div>
            </div>

            <button
              onClick={handleEnhance}
              disabled={loadingStates['default'] || !inputPrompt.trim()}
              className="btn-primary w-full justify-center py-2.5 disabled:opacity-40"
            >
              {loadingStates['default'] ? (
                <>
                  <span className="material-symbols-outlined animate-spin text-sm">sync</span>
                  Enhancing...
                </>
              ) : (
                <>
                  <span className="material-symbols-outlined text-sm">bolt</span>
                  Enhance Prompt
                </>
              )}
            </button>
          </div>

          {/* Results Column */}
          <div className="lg:col-span-7 space-y-4">
            <div className="card overflow-hidden flex flex-col min-h-[460px]">
              {/* Type Switcher */}
              <div className="p-3 border-b border-outline-variant bg-surface-container-high/40 flex flex-wrap gap-1">
                {types.map((type) => (
                  <button
                    key={type.id}
                    onClick={() => fetchType(type.id)}
                    className={`px-2.5 py-1.5 rounded text-xs font-medium border transition-colors ${
                      selectedType === type.id
                        ? 'bg-primary border-primary text-on-primary'
                        : 'bg-surface-container border-outline-variant text-on-surface-variant hover:border-outline hover:text-on-surface'
                    }`}
                  >
                    {type.label}
                  </button>
                ))}
              </div>

              {/* Strategy Description */}
              <div className="px-4 py-2 border-b border-outline-variant bg-primary-container/20">
                <p className="text-2xs text-on-surface-variant">
                  <span className="font-semibold text-primary uppercase mr-1">Method:</span>
                  {types.find(t => t.id === selectedType)?.desc}
                </p>
              </div>

              {/* Output Content Area */}
              <div className="p-4 flex-1 overflow-y-auto text-sm leading-relaxed">
                {loadingStates[selectedType] ? (
                  <div className="h-full flex flex-col items-center justify-center text-center py-20">
                    <div className="w-8 h-8 border-2 border-outline border-t-primary rounded-full animate-spin mb-4" />
                    <p className="text-xs text-on-surface-variant">Synthesizing structure...</p>
                  </div>
                ) : !results[selectedType] ? (
                  <div className="h-full flex flex-col items-center justify-center text-center py-20 opacity-30">
                    <span className="material-symbols-outlined text-4xl mb-3 text-on-surface-variant">precision_manufacturing</span>
                    <p className="text-sm font-semibold">Awaiting input</p>
                    <p className="text-xs mt-1 text-on-surface-variant max-w-xs mx-auto">Fill in the prompt details and initialize synthesis.</p>
                  </div>
                ) : (
                  <div className="code-block h-full whitespace-pre-wrap font-mono p-0 bg-transparent border-none">
                    {results[selectedType]}
                  </div>
                )}
              </div>

              {/* Actions Footer */}
              <div className="p-3 border-t border-outline-variant bg-surface-container-high/40 flex justify-end">
                <button
                  onClick={copyToClipboard}
                  disabled={!results[selectedType]}
                  className="btn-primary text-xs py-1.5 px-4 disabled:opacity-30"
                >
                  <span className="material-symbols-outlined text-sm">content_copy</span>
                  Copy Output
                </button>
              </div>
            </div>

            {/* Glossary Table */}
            <div className="card overflow-hidden">
              <div className="px-4 py-2 border-b border-outline-variant">
                <span className="section-label">Glossary of Strategies</span>
              </div>
              <div className="divide-y divide-outline-variant/60">
                {types.map((type) => (
                  <div key={type.id} className="grid grid-cols-1 sm:grid-cols-4 gap-1 sm:gap-2 px-4 py-2.5 hover:bg-surface-container-high/40 transition-colors">
                    <span className="text-xs font-semibold text-on-surface sm:col-span-1">{type.label}</span>
                    <span className="text-xs text-on-surface-variant sm:col-span-3 leading-relaxed">{type.desc}</span>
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