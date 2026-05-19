"use client";

import DashboardLayout from "@/components/layout/DashboardLayout";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function DashboardPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadDashboard() {
      try {
        const res = await fetch("/api/dashboard");
        if (res.ok) {
          const json = await res.json();
          setData(json);
        }
      } catch (err) {
        console.error("Failed to load dashboard:", err);
      } finally {
        setLoading(false);
      }
    }
    loadDashboard();
  }, []);

  if (loading) {
    return (
      <DashboardLayout>
        <div className="p-6 max-w-6xl mx-auto space-y-8 animate-pulse">
          <div className="h-10 w-48 bg-surface-container rounded" />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-28 bg-surface-container rounded-lg" />
            ))}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="h-64 bg-surface-container rounded-lg lg:col-span-1" />
            <div className="h-64 bg-surface-container rounded-lg lg:col-span-2" />
          </div>
        </div>
      </DashboardLayout>
    );
  }

  const stats = [
    { label: "Prompts created", value: data?.promptsCreated ?? 0, delta: "+1 this week", icon: "edit_note" },
    { label: "Total upvotes", value: data?.totalUpvotes ?? 0, delta: "Active votes", icon: "thumb_up" },
    { label: "Saved", value: data?.saved?.length ?? 0, delta: "Bookmarks", icon: "bookmark" },
    { label: "Forks", value: "0", delta: "Derived copies", icon: "fork_right" },
  ];

  const recent = data?.recent || [];
  const saved = data?.saved || [];

  return (
    <DashboardLayout>
      <div className="p-6 max-w-6xl mx-auto">
        {/* Page header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-lg font-semibold text-on-surface">Good morning 👋</h2>
            <p className="text-sm text-on-surface-variant mt-0.5">Here's what's happening today.</p>
          </div>
          <Link href="/publish" className="btn-primary text-sm">
            <span className="material-symbols-outlined" style={{ fontSize: 16 }}>add</span>
            New prompt
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((s) => (
            <div key={s.label} className="stat-card">
              <div className="flex items-center justify-between mb-3">
                <span className="section-label">{s.label}</span>
                <span className="material-symbols-outlined text-on-surface-variant" style={{ fontSize: 16 }}>
                  {s.icon}
                </span>
              </div>
              <p className="text-2xl font-bold text-on-surface">{s.value}</p>
              <p className="text-xs text-on-surface-variant mt-1">{s.delta}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent activity */}
          <div className="lg:col-span-1 card p-0 overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-outline-variant">
              <p className="text-sm font-semibold text-on-surface">Recent activity</p>
              <Link href="/feed" className="text-xs text-on-surface-variant hover:text-primary transition-colors">
                View all
              </Link>
            </div>
            <div className="divide-y divide-outline-variant">
              {recent.length === 0 ? (
                <div className="p-8 text-center text-xs text-on-surface-variant">
                  No recent prompts. Click 'New prompt' to start!
                </div>
              ) : (
                recent.map((r: any) => (
                  <div
                    key={r.id}
                    className="flex items-center gap-3 px-4 py-3 hover:bg-surface-container-high transition-colors"
                  >
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-on-surface truncate">{r.title}</p>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="tag">{r.category}</span>
                        <span className="text-xs text-on-surface-variant">{r.time}</span>
                      </div>
                    </div>
                    <span className="text-xs text-on-surface-variant shrink-0">{r.uses} forks</span>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Saved prompts */}
          <div className="lg:col-span-2 card p-0 overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-outline-variant">
              <p className="text-sm font-semibold text-on-surface">Trending prompts</p>
              <div className="flex items-center gap-2">
                <Link href="/feed" className="text-xs text-on-surface-variant hover:text-primary transition-colors">
                  Explore
                </Link>
              </div>
            </div>
            <div className="divide-y divide-outline-variant">
              {saved.length === 0 ? (
                <div className="p-8 text-center text-xs text-on-surface-variant">
                  No public prompts available yet.
                </div>
              ) : (
                saved.map((s: any) => (
                  <div
                    key={s.id}
                    className="flex items-center gap-4 px-4 py-3 hover:bg-surface-container-high transition-colors group"
                  >
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-on-surface group-hover:text-primary transition-colors truncate">
                        {s.title}
                      </p>
                      <span className="tag mt-1 inline-block">{s.category}</span>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-xs text-on-surface-variant">{s.uses} upvotes</span>
                      <Link
                        href="/feed"
                        className="p-1 rounded text-on-surface-variant hover:text-primary hover:bg-surface-container-highest transition-colors opacity-0 group-hover:opacity-100"
                      >
                        <span className="material-symbols-outlined" style={{ fontSize: 14 }}>open_in_new</span>
                      </Link>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Add placeholder */}
            <Link
              href="/publish"
              className="flex items-center justify-center gap-2 m-4 p-4 rounded-md border border-dashed border-outline hover:border-primary/40 hover:bg-surface-container-high transition-all group"
            >
              <span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary" style={{ fontSize: 16 }}>
                add
              </span>
              <span className="text-sm text-on-surface-variant group-hover:text-primary transition-colors">
                Publish a new prompt
              </span>
            </Link>
          </div>
        </div>

        {/* Quick launch */}
        <div className="mt-6 card p-4">
          <p className="text-sm font-semibold text-on-surface mb-4">Quick launch</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
            {[
              { href: "/tools/enhancer", icon: "auto_fix_high", label: "Enhancer" },
              { href: "/tools/analyzer", icon: "analytics", label: "Analyzer" },
              { href: "/tools/lab", icon: "science", label: "Lab" },
              { href: "/tools/generator", icon: "smart_toy", label: "Generator" },
              { href: "/tools/clinic", icon: "healing", label: "Clinic" },
              { href: "/tools/compare", icon: "compare_arrows", label: "Compare" },
            ].map((t) => (
              <Link
                key={t.href}
                href={t.href}
                className="flex flex-col items-center gap-2 p-3 rounded-md hover:bg-surface-container-high border border-outline-variant hover:border-outline transition-all group"
              >
                <span
                  className="material-symbols-outlined text-on-surface-variant group-hover:text-primary transition-colors"
                  style={{ fontSize: 20 }}
                >
                  {t.icon}
                </span>
                <span className="text-xs text-on-surface-variant group-hover:text-on-surface transition-colors">
                  {t.label}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}