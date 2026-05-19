"use client";

import DashboardLayout from "@/components/layout/DashboardLayout";
import Link from "next/link";

export default function AurelianThemePage() {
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
          <Link href="/themes/aurelian" className="px-4 py-1.5 rounded text-xs font-semibold bg-[#FDBB21]/10 text-[#FDBB21] border border-[#FDBB21]/30">
            Aurelian Gold
          </Link>
          <Link href="/themes/obsidian" className="px-4 py-1.5 rounded text-xs font-semibold text-on-surface-variant hover:bg-surface-container border border-outline-variant/60 transition-colors">
            Obsidian Dark
          </Link>
        </div>

        {/* Theme Preview Card */}
        <div className="card overflow-hidden relative">
          <div className="absolute top-0 left-0 right-0 h-0.5 bg-[#FDBB21]" />
          
          <div className="flex items-center justify-between px-4 py-3 border-b border-outline-variant bg-surface-container-high/40">
            <div className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-[#3A3226]" />
              <div className="w-2.5 h-2.5 rounded-full bg-[#3A3226]" />
              <div className="w-2.5 h-2.5 rounded-full bg-[#3A3226]" />
            </div>
            <span className="text-[10px] font-mono text-[#D4AF37] tracking-wider uppercase font-semibold">Aurelian Gold Preview</span>
            <button className="bg-gradient-to-r from-[#D4AF37] to-[#FDBB21] text-black px-3 py-1 rounded text-2xs font-semibold hover:brightness-110 transition-all">
              Apply Theme
            </button>
          </div>

          <div className="p-6 font-mono text-xs leading-relaxed bg-[#12100E] text-[#C4B59D] min-h-[220px]">
            <p className="text-[#8B7D6B] mb-4 italic">{"/* Alchemical Synthesis Initiated */"}</p>
            
            <div className="space-y-1">
              <div>
                <span className="text-[#E8DCC4]">define</span> <span className="text-[#FDBB21] font-bold">persona</span> <span className="text-[#8B7D6B]">{"{"}</span>
              </div>
              <div className="pl-4">
                role: <span className="text-[#D4AF37]">"Master Copywriter"</span>,<br/>
                tone: <span className="text-[#D4AF37]">"Persuasive, minimal"</span>,<br/>
                target: <span className="text-[#FDBB21] border-b border-[#FDBB21]/30">{"{{audience_segment}}"}</span>
              </div>
              <div>
                <span className="text-[#8B7D6B]">{"}"}</span>
              </div>
            </div>
            
            <div className="mt-6 flex items-center gap-2 bg-[#FDBB21]/5 p-2.5 border-l-2 border-[#FDBB21] max-w-sm">
              <span className="text-[#E8DCC4]">Framework compilation...</span>
              <span className="text-[#FDBB21] text-2xs uppercase font-bold">Success</span>
            </div>
          </div>
        </div>
        
        <div className="card p-5 bg-[#FDBB21]/5 border-[#FDBB21]/20">
          <h4 className="text-[#FDBB21] font-semibold text-xs mb-1.5">Theme Details</h4>
          <p className="text-on-surface-variant text-2xs leading-relaxed">
            Aurelian Gold is our legacy theme, maintaining the classic "Alchemical" aesthetic. It features rich warm grays, striking gold accents, and a serif-influenced typography setting for an editorial feel within the code editor.
          </p>
        </div>
      </div>
    </DashboardLayout>
  );
}