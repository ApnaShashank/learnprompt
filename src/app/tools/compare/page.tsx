"use client";

import DashboardLayout from "@/components/layout/DashboardLayout";
import { useState } from "react";

export default function PromptComparePage() {
  const [topic, setTopic] = useState("");
  const [candidateA, setCandidateA] = useState<string | null>(null);
  const [candidateB, setCandidateB] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState("");

  const handleGenerate = async () => {
    if (!topic.trim()) return;
    setIsGenerating(true);
    setError("");
    
    try {
      const response = await fetch("/api/compare", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: topic }),
      });
      const data = await response.json();
      
      if (!response.ok) throw new Error(data.error || "Generation failed");
      setCandidateA(data.candidateA);
      setCandidateB(data.candidateB);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="p-6 max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-lg font-semibold text-on-surface">A/B Compare</h2>
            <p className="text-sm text-on-surface-variant mt-0.5">Test and compare two creative directions for the same concept.</p>
          </div>
          <div className="flex items-center gap-4 bg-surface-container px-3 py-1.5 rounded-lg border border-outline-variant">
            <div className="text-right">
              <span className="text-[10px] text-on-surface-variant uppercase block">Total Votes</span>
              <span className="text-sm font-bold text-primary">12,408</span>
            </div>
            <div className="h-6 w-[1px] bg-outline-variant" />
            <div>
              <span className="text-[10px] text-on-surface-variant uppercase block">Remaining</span>
              <span className="text-sm font-bold text-on-surface">14h 22m</span>
            </div>
          </div>
        </div>

        {/* Input bar */}
        <div className="card p-4 mb-6 flex flex-col sm:flex-row gap-3 items-center">
          <input 
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="input-base flex-1 py-2.5 text-sm"
            placeholder="Enter a prompt concept (e.g. 'A vintage library at night')"
          />
          <button 
            onClick={handleGenerate}
            disabled={isGenerating || !topic.trim()}
            className="btn-primary text-sm py-2.5 px-6 shrink-0 disabled:opacity-40"
          >
            {isGenerating ? (
              <>
                <span className="material-symbols-outlined animate-spin text-sm">sync</span>
                Generating...
              </>
            ) : (
              <>
                <span className="material-symbols-outlined text-sm">compare_arrows</span>
                Generate Variants
              </>
            )}
          </button>
        </div>

        {error && (
          <div className="mb-6 px-4 py-3 rounded bg-error-container border border-error/20 text-sm text-error">
            {error}
          </div>
        )}

        {/* Comparison columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Variant A */}
          <div className="space-y-4">
            <div className="card overflow-hidden flex flex-col">
              <div className="aspect-[16/10] bg-surface-container-high relative overflow-hidden">
                <img
                  alt="Variant A"
                  className="w-full h-full object-cover opacity-80"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCY_yw1ZBlqNe2dFfv2Glkuiwl8PtglJgBXhe01_ixhqbVxRnExFRP5J_LEyKSsbdLDd7KoAbAcoid7L7TD1PMOZ9mM9YCoXQ-BDBmXQcWMZX2xJorQ-lrXg2sJ-x89iAaiKNwVTdqH2OO42JZhB5bVuKaTDeB3x3yRgfYqrnCxZhm7FjSB9R3UzvsqiAQB24zmcoTSR84Qc6BH6jtfzPjQbuPiVvPHs6QFPXNfwq8ecjAKSX7D-R7n3WfcPtiuaYFh-LigGBFKRApc"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
                <div className="absolute top-3 left-3 bg-primary text-on-primary text-[10px] font-bold px-2 py-0.5 rounded">
                  Candidate A
                </div>
                <div className="absolute top-3 right-3 bg-background/80 backdrop-blur border border-outline-variant px-3 py-1.5 rounded flex items-center gap-1.5">
                  <span className="text-sm font-bold text-primary">64%</span>
                  <span className="text-2xs text-on-surface-variant uppercase font-semibold">Leading</span>
                </div>
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-semibold text-on-surface">Variant A: Structural</h3>
                  <span className="tag">GPT-4-Turbo</span>
                </div>
                <div className="bg-surface-container-high p-4 rounded border border-outline-variant/60 font-mono text-xs leading-relaxed flex-1 min-h-[120px] whitespace-pre-wrap">
                  {isGenerating ? (
                    <div className="h-full flex items-center justify-center">
                      <div className="w-5 h-5 border border-outline border-t-primary rounded-full animate-spin" />
                    </div>
                  ) : candidateA ? (
                    candidateA
                  ) : (
                    "Awaiting variant generation..."
                  )}
                </div>
                <div className="flex gap-1.5 mt-4">
                  <span className="tag">Literal</span>
                  <span className="tag">Detailed</span>
                </div>
              </div>
            </div>
            <button className="btn-primary w-full justify-center py-2.5">
              Vote Variant A
            </button>
          </div>

          {/* Variant B */}
          <div className="space-y-4">
            <div className="card overflow-hidden flex flex-col">
              <div className="aspect-[16/10] bg-surface-container-high relative overflow-hidden">
                <img
                  alt="Variant B"
                  className="w-full h-full object-cover opacity-80"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBg8aZ-uzPOMPNTnBOjoPlSaUzlCTkJl9MxAC8FUzj_w9aOBVNihoeZCeVM8l5SkElJOa1bYGntAI-vW8GEmHVVbCayoAokcSf89-eRXYe851o8h49M_lOgvHn3yslWiDBXsIDw9i1e--25M_zyqZjCbpREYUNy5YesodO9K-M2mtisO42fGwhVIrruU0p72pJY_kjouWVKlbS944BnjqX-Am-ZINnUWj8Z1UpCMnSPnl4Yd_oLzNG5JjJXrrBGHkfGWxs42mu7mcMK"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
                <div className="absolute top-3 left-3 bg-surface-container-highest border border-outline-variant text-on-surface text-[10px] font-bold px-2 py-0.5 rounded">
                  Candidate B
                </div>
                <div className="absolute top-3 right-3 bg-background/80 backdrop-blur border border-outline-variant px-3 py-1.5 rounded flex items-center gap-1.5">
                  <span className="text-sm font-bold text-on-surface-variant">36%</span>
                </div>
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-semibold text-on-surface">Variant B: Atmospheric</h3>
                  <span className="tag">Claude-3-Opus</span>
                </div>
                <div className="bg-surface-container-high p-4 rounded border border-outline-variant/60 font-mono text-xs leading-relaxed flex-1 min-h-[120px] whitespace-pre-wrap">
                  {isGenerating ? (
                    <div className="h-full flex items-center justify-center">
                      <div className="w-5 h-5 border border-outline border-t-primary rounded-full animate-spin" />
                    </div>
                  ) : candidateB ? (
                    candidateB
                  ) : (
                    "Awaiting variant generation..."
                  )}
                </div>
                <div className="flex gap-1.5 mt-4">
                  <span className="tag">Atmospheric</span>
                  <span className="tag">Concise</span>
                </div>
              </div>
            </div>
            <button className="btn-ghost w-full justify-center py-2.5">
              Vote Variant B
            </button>
          </div>
        </div>

        {/* Feature stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10 card p-6">
          <div className="space-y-2">
            <span className="material-symbols-outlined text-primary" style={{ fontSize: 20 }}>analytics</span>
            <h4 className="text-sm font-semibold text-on-surface">Insight Engine</h4>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Candidate A currently outperforms in atmospheric depth evaluations by 22% among senior prompt testers.
            </p>
          </div>
          <div className="space-y-2">
            <span className="material-symbols-outlined text-primary" style={{ fontSize: 20 }}>token</span>
            <h4 className="text-sm font-semibold text-on-surface">Token Efficiency</h4>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Candidate B utilizes 45% fewer tokens while maintaining high semantic alignment with original objectives.
            </p>
          </div>
          <div className="space-y-2">
            <span className="material-symbols-outlined text-primary" style={{ fontSize: 20 }}>tune</span>
            <h4 className="text-sm font-semibold text-on-surface">Model Variance</h4>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Testing demonstrates that Claude-3-Opus (B) tends toward higher color contrast settings compared to GPT-4 (A).
            </p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}