"use client";

import DashboardLayout from "@/components/layout/DashboardLayout";
import { useState } from "react";

export default function PromptLabPage() {
  const [prompt, setPrompt] = useState("");
  const [temperature, setTemperature] = useState("0.7");
  const [topP, setTopP] = useState("1.0");
  
  const [result, setResult] = useState("");
  const [latency, setLatency] = useState(0);
  const [tokens, setTokens] = useState(0);
  
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState("");

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setIsGenerating(true);
    setError("");
    
    try {
      const response = await fetch("/api/lab", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt, temperature, topP }),
      });
      const data = await response.json();
      
      if (!response.ok) throw new Error(data.error || "Generation failed");
      setResult(data.result);
      setLatency(data.latency);
      setTokens(data.tokens);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleClear = () => {
    setPrompt("");
    setResult("");
    setLatency(0);
    setTokens(0);
    setError("");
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
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-lg font-semibold text-on-surface">Prompt Lab</h2>
            <p className="text-sm text-on-surface-variant mt-0.5">Test, tune parameters, and analyze generation latency in real-time.</p>
          </div>
          {/* Sub tabs */}
          <div className="flex items-center gap-1 bg-surface-container p-1 rounded-lg border border-outline-variant">
            <button className="px-3 py-1.5 text-xs font-medium bg-surface-container-high text-on-surface rounded-md">Text</button>
            <button className="px-3 py-1.5 text-xs font-medium text-on-surface-variant hover:text-on-surface transition-colors">Image</button>
            <button className="px-3 py-1.5 text-xs font-medium text-on-surface-variant hover:text-on-surface transition-colors">Code</button>
          </div>
        </div>

        {error && (
          <div className="mb-6 px-4 py-3 rounded bg-error-container border border-error/20 text-sm text-error">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch mb-6">
          {/* Input Panel */}
          <div className="card flex flex-col min-h-[460px]">
            <div className="flex items-center justify-between px-4 py-3 border-b border-outline-variant">
              <span className="section-label">System & User Prompt</span>
              <span className="tag">Markdown OK</span>
            </div>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="w-full flex-1 bg-transparent border-none text-sm text-on-surface leading-relaxed p-4 resize-none outline-none font-mono"
              placeholder="Enter your prompts and instructions here..."
            />
            <div className="px-4 py-3 border-t border-outline-variant bg-surface-container-high/40 flex items-center justify-between">
              <div className="flex gap-2">
                <button className="btn-ghost text-2xs py-1.5 px-3">Templates</button>
                <button className="btn-ghost text-2xs py-1.5 px-3">Variables</button>
              </div>
              <div className="flex gap-2">
                <button onClick={handleClear} className="btn-ghost text-2xs py-1.5 px-3">
                  Clear
                </button>
                <button
                  onClick={handleGenerate}
                  disabled={isGenerating || !prompt.trim()}
                  className="btn-primary text-2xs py-1.5 px-4 disabled:opacity-40"
                >
                  {isGenerating ? (
                    <>
                      <span className="material-symbols-outlined animate-spin text-[14px]">sync</span>
                      Running...
                    </>
                  ) : (
                    <>
                      <span className="material-symbols-outlined text-[14px]">bolt</span>
                      Execute
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Output Panel */}
          <div className="card flex flex-col min-h-[460px]">
            <div className="flex items-center justify-between px-4 py-3 border-b border-outline-variant">
              <span className="section-label">Generation Canvas</span>
              <div className="flex items-center gap-1.5">
                <span className={`w-1.5 h-1.5 rounded-full ${isGenerating ? 'bg-primary animate-pulse' : result ? 'bg-emerald-500' : 'bg-outline-variant'}`} />
                <span className="text-[10px] text-on-surface-variant font-medium uppercase tracking-wider">
                  {isGenerating ? "Running" : result ? "Complete" : "Awaiting"}
                </span>
              </div>
            </div>
            <div className="flex-1 p-4 overflow-y-auto font-mono text-xs leading-relaxed">
              {isGenerating ? (
                <div className="h-full flex items-center justify-center">
                  <div className="w-6 h-6 border-2 border-outline border-t-primary rounded-full animate-spin" />
                </div>
              ) : result ? (
                <div className="whitespace-pre-wrap">{result}</div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center opacity-35">
                  <span className="material-symbols-outlined text-3xl mb-2 text-on-surface-variant">auto_awesome</span>
                  <p className="text-xs font-semibold">Canvas Empty</p>
                  <p className="text-2xs text-on-surface-variant max-w-xs mt-0.5">Click execute to stream generations here.</p>
                </div>
              )}
            </div>
            <div className="px-4 py-3 border-t border-outline-variant bg-surface-container-high/40 flex items-center justify-between shrink-0">
              <div className="flex gap-4">
                <div className="flex flex-col">
                  <span className="text-[9px] font-bold text-on-surface-variant uppercase tracking-wider">Latency</span>
                  <span className="text-xs text-on-surface font-mono mt-0.5">{latency}ms</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[9px] font-bold text-on-surface-variant uppercase tracking-wider">Tokens</span>
                  <span className="text-xs text-on-surface font-mono mt-0.5">{tokens}</span>
                </div>
              </div>
              <div className="flex gap-1.5">
                <button
                  onClick={copyToClipboard}
                  disabled={!result}
                  className="p-1.5 rounded border border-outline-variant bg-surface-container hover:text-primary transition-colors disabled:opacity-30"
                  title="Copy"
                >
                  <span className="material-symbols-outlined text-xs">content_copy</span>
                </button>
                <button
                  disabled={!result}
                  className="p-1.5 rounded border border-outline-variant bg-surface-container hover:text-primary transition-colors disabled:opacity-30"
                  title="Share"
                >
                  <span className="material-symbols-outlined text-xs">share</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Configurations grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Slider Config */}
          <div className="card p-5 space-y-4">
            <div className="flex items-center gap-2 text-primary mb-1">
              <span className="material-symbols-outlined text-sm">tune</span>
              <span className="text-xs font-bold uppercase tracking-wider">Model Parameters</span>
            </div>
            <div className="space-y-4">
              <div className="space-y-1.5">
                <div className="flex justify-between text-2xs text-on-surface-variant font-medium">
                  <span>Temperature</span>
                  <span className="text-on-surface font-mono">{temperature}</span>
                </div>
                <input 
                  type="range" min="0" max="2" step="0.1" 
                  value={temperature} onChange={(e) => setTemperature(e.target.value)}
                  className="w-full h-1 bg-outline rounded appearance-none cursor-pointer accent-primary" 
                />
              </div>
              <div className="space-y-1.5">
                <div className="flex justify-between text-2xs text-on-surface-variant font-medium">
                  <span>Top P</span>
                  <span className="text-on-surface font-mono">{topP}</span>
                </div>
                <input 
                  type="range" min="0" max="1" step="0.1" 
                  value={topP} onChange={(e) => setTopP(e.target.value)}
                  className="w-full h-1 bg-outline rounded appearance-none cursor-pointer accent-primary" 
                />
              </div>
            </div>
          </div>

          {/* Content filters */}
          <div className="card p-5 space-y-4">
            <div className="flex items-center gap-2 text-primary mb-1">
              <span className="material-symbols-outlined text-sm">shield</span>
              <span className="text-xs font-bold uppercase tracking-wider">Content Filters</span>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between p-2 rounded bg-surface-container-high/40 border border-outline-variant/60">
                <span className="text-xs text-on-surface-variant">Strict Alignment</span>
                <span className="text-2xs text-emerald-500 font-semibold uppercase">Active</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded bg-surface-container-high/40 border border-outline-variant/60">
                <span className="text-xs text-on-surface-variant">Tone Consistency</span>
                <span className="text-2xs text-on-surface-variant font-medium">Disabled</span>
              </div>
            </div>
          </div>

          {/* Activity */}
          <div className="card p-5 space-y-4">
            <div className="flex items-center gap-2 text-primary mb-1">
              <span className="material-symbols-outlined text-sm">history_edu</span>
              <span className="text-xs font-bold uppercase tracking-wider">Recent Activity</span>
            </div>
            <div className="space-y-3 font-mono text-[11px] leading-relaxed">
              <div className="border-l border-primary pl-3 py-0.5">
                <p className="text-on-surface truncate">"Technical writer assistant v2"</p>
                <span className="text-[9px] text-on-surface-variant">2 mins ago · Success</span>
              </div>
              <div className="border-l border-outline-variant pl-3 py-0.5">
                <p className="text-on-surface truncate">"Python refactor bot"</p>
                <span className="text-[9px] text-on-surface-variant">15 mins ago · Success</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}