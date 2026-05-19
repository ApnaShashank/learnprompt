"use client";

import DashboardLayout from "@/components/layout/DashboardLayout";
import Link from "next/link";

export default function AmberThemePage() {
  return (
    <DashboardLayout>
      <div className="p-6 max-w-5xl mx-auto space-y-6">
        <div>
          <h2 className="text-lg font-semibold text-on-surface">Editor Themes</h2>
          <p className="text-sm text-on-surface-variant mt-0.5">Customize your Prompt Lab editor environment.</p>
        </div>

        {/* Tab Links */}
        <div className="flex gap-2">
          <Link href="/themes/amber" className="px-4 py-1.5 rounded text-xs font-semibold bg-amber-500/10 text-amber-500 border border-amber-500/30">
            Amber Console
          </Link>
          <Link href="/themes/aurelian" className="px-4 py-1.5 rounded text-xs font-semibold text-on-surface-variant hover:bg-surface-container border border-outline-variant/60 transition-colors">
            Aurelian Gold
          </Link>
          <Link href="/themes/obsidian" className="px-4 py-1.5 rounded text-xs font-semibold text-on-surface-variant hover:bg-surface-container border border-outline-variant/60 transition-colors">
            Obsidian Dark
          </Link>
        </div>

        {/* Theme Preview Card */}
        <div className="card overflow-hidden relative">
          <div className="absolute top-0 left-0 right-0 h-0.5 bg-amber-500" />
          
          <div className="flex items-center justify-between px-4 py-3 border-b border-outline-variant bg-surface-container-high/40">
            <div className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
              <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
              <div className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
            </div>
            <span className="text-[10px] font-mono text-amber-500/80 uppercase tracking-wider">Amber Console Preview</span>
            <button className="bg-amber-500 text-black px-3 py-1 rounded text-2xs font-semibold hover:bg-amber-400 transition-colors">
              Apply Theme
            </button>
          </div>

          <div className="p-6 font-mono text-xs leading-relaxed bg-[#0a0a0a] text-amber-500 min-h-[220px]">
            <p className="opacity-55 mb-2">{"// System initialization complete."}</p>
            <p className="opacity-55 mb-4">{"// Loading user architecture..."}</p>

            <div className="space-y-1">
              <div>
                <span className="text-amber-600">const</span> <span className="text-amber-300">systemPrompt</span> <span className="text-amber-600">=</span> <span className="text-amber-400">`</span>
              </div>
              <div className="pl-4">
                You are a senior data scientist. <br/>
                Analyze the following <span className="text-amber-300 font-bold">{"{{dataset}}"}</span> and output a JSON array.<br/>
                Ensure all keys are camelCase.
              </div>
              <div>
                <span className="text-amber-400">`</span><span className="text-amber-600">;</span>
              </div>
            </div>
            
            <div className="mt-6 flex items-center gap-2">
              <span className="text-amber-600">root@learnprompt:~$</span>
              <span className="text-amber-400 w-1.5 h-3 bg-amber-400 animate-pulse inline-block"></span>
            </div>
          </div>
        </div>
        
        <div className="card p-5 bg-amber-500/5 border-amber-500/20">
          <h4 className="text-amber-500 font-semibold text-xs mb-1.5">Theme Details</h4>
          <p className="text-on-surface-variant text-2xs leading-relaxed">
            The Amber Console theme is designed for long coding sessions in low-light environments. It reduces blue-light exposure while maintaining high contrast for variable syntax highlighting. Inspired by vintage monochrome CRT monitors.
          </p>
        </div>
      </div>
    </DashboardLayout>
  );
}