"use client";

import DashboardLayout from "@/components/layout/DashboardLayout";
import Link from "next/link";

export default function ObsidianThemePage() {
  return (
    <DashboardLayout>
      <div className="p-6 max-w-5xl mx-auto space-y-6">
        <div>
          <h2 className="text-lg font-semibold text-on-surface">Editor Themes</h2>
          <p className="text-sm text-on-surface-variant mt-0.5">Customize your Prompt Lab editor environment.</p>
        </div>

        {/* Tab Links */}
        <div className="flex gap-2">
          <Link href="/themes/amber" className="px-4 py-1.5 rounded text-xs font-semibold text-on-surface-variant hover:bg-surface-container border border-outline-variant/60 transition-colors">
            Amber Console
          </Link>
          <Link href="/themes/aurelian" className="px-4 py-1.5 rounded text-xs font-semibold text-on-surface-variant hover:bg-surface-container border border-outline-variant/60 transition-colors">
            Aurelian Gold
          </Link>
          <Link href="/themes/obsidian" className="px-4 py-1.5 rounded text-xs font-semibold bg-[#3b82f6]/10 text-[#3b82f6] border border-[#3b82f6]/30">
            Obsidian Dark
          </Link>
        </div>

        {/* Theme Preview Card */}
        <div className="card overflow-hidden relative">
          <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#3b82f6] to-[#8b5cf6]" />
          
          <div className="flex items-center justify-between px-4 py-3 border-b border-[#1e293b] bg-[#0f172a]">
            <div className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-[#ef4444]" />
              <div className="w-2.5 h-2.5 rounded-full bg-[#eab308]" />
              <div className="w-2.5 h-2.5 rounded-full bg-[#22c55e]" />
            </div>
            <span className="text-[10px] font-mono text-[#94a3b8] tracking-wider uppercase font-semibold">Obsidian IDE Preview</span>
            <button className="bg-[#3b82f6] text-white px-3 py-1 rounded text-2xs font-semibold hover:bg-[#2563eb] transition-colors">
              Apply Theme
            </button>
          </div>

          <div className="p-6 font-mono text-xs leading-relaxed bg-[#0b0f19] text-[#abb2bf] min-h-[220px]">
            <p className="text-[#64748b] mb-4">{"// Obsidian Syntax Engine Online"}</p>
            
            <div className="space-y-1">
              <div>
                <span className="text-[#c678dd]">import</span> <span className="text-[#e5c07b]">{"{ Context }"}</span> <span className="text-[#c678dd]">from</span> <span className="text-[#98c379]">'@learnprompt/core'</span><span className="text-[#abb2bf]">;</span>
              </div>
              <div className="pt-2">
                <span className="text-[#c678dd]">function</span> <span className="text-[#61afef]">generateBlueprint</span><span className="text-[#abb2bf]">(</span><span className="text-[#e06c75]">vars</span><span className="text-[#abb2bf]">) {"{"}</span>
              </div>
              <div className="pl-4">
                <span className="text-[#c678dd]">return</span> <span className="text-[#98c379]">`</span><br/>
                <span className="text-[#56b6c2]">System:</span> You are a highly logical assistant.<br/>
                <span className="text-[#56b6c2]">Task:</span> Convert <span className="text-[#d19a66]">{"${vars.input}"}</span> into Markdown.<br/>
                <span className="text-[#98c379]">`</span><span className="text-[#abb2bf]">;</span>
              </div>
              <div>
                <span className="text-[#abb2bf]">{"}"}</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="card p-5 bg-[#3b82f6]/5 border-[#3b82f6]/20">
          <h4 className="text-[#3b82f6] font-semibold text-xs mb-1.5">Theme Details</h4>
          <p className="text-on-surface-variant text-2xs leading-relaxed">
            Obsidian Dark offers a high-contrast, modern developer experience. Utilizing cool slate backgrounds and vibrant syntax highlighting (purples, blues, and greens), it's optimized for engineers transitioning from popular IDEs like VS Code.
          </p>
        </div>
      </div>
    </DashboardLayout>
  );
}