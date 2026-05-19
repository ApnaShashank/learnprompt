"use client";

import DashboardLayout from "@/components/layout/DashboardLayout";
import { useSession } from "next-auth/react";
import Image from "next/image";

const stats = [
  { label: "Prompts published", value: "34" },
  { label: "Total upvotes", value: "2,891" },
  { label: "Followers", value: "412" },
  { label: "Forks", value: "87" },
];

const published = [
  { title: "SQL Query Optimizer", category: "Coding", upvotes: 412, forks: 24, date: "Apr 12, 2026" },
  { title: "Narrative Arc Synthesis", category: "Creative", upvotes: 318, forks: 18, date: "Mar 28, 2026" },
  { title: "Executive Summary Engine", category: "Writing", upvotes: 287, forks: 14, date: "Mar 10, 2026" },
  { title: "First Principles Tutor", category: "Learning", upvotes: 198, forks: 9, date: "Feb 24, 2026" },
];

export default function ProfilePage() {
  const { data: session } = useSession();
  const name = session?.user?.name || "Your Name";
  const email = session?.user?.email || "your@email.com";

  return (
    <DashboardLayout>
      <div className="p-6 max-w-4xl mx-auto">
        {/* Profile header */}
        <div className="card p-6 mb-6 flex flex-col sm:flex-row items-start sm:items-center gap-5">
          <div className="w-16 h-16 rounded-full border-2 border-primary/30 shrink-0 relative overflow-hidden">
            <Image
              src={`https://api.dicebear.com/7.x/initials/svg?seed=${name}&backgroundColor=6366f1`}
              alt={name}
              fill
              sizes="64px"
              className="object-cover"
            />
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="text-lg font-bold text-on-surface">{name}</h2>
            <p className="text-sm text-on-surface-variant">{email}</p>
            <div className="flex gap-2 mt-2">
              <span className="tag">Pro member</span>
              <span className="tag">Joined Oct 2025</span>
            </div>
          </div>
          <button className="btn-ghost text-sm shrink-0">
            <span className="material-symbols-outlined" style={{ fontSize: 14 }}>edit</span>
            Edit profile
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
          {stats.map((s) => (
            <div key={s.label} className="stat-card">
              <p className="section-label mb-2">{s.label}</p>
              <p className="text-xl font-bold text-on-surface">{s.value}</p>
            </div>
          ))}
        </div>

        {/* Published prompts */}
        <p className="section-label mb-3">Published prompts</p>
        <div className="card overflow-hidden">
          <div className="grid grid-cols-12 px-4 py-2.5 border-b border-outline-variant">
            <span className="col-span-5 section-label">Title</span>
            <span className="col-span-2 section-label">Category</span>
            <span className="col-span-2 section-label text-right">↑ Upvotes</span>
            <span className="col-span-2 section-label text-right">Forks</span>
            <span className="col-span-1 section-label text-right">Date</span>
          </div>
          {published.map((p) => (
            <div
              key={p.title}
              className="grid grid-cols-12 px-4 py-3 border-b border-outline-variant last:border-0 hover:bg-surface-container-high transition-colors items-center group"
            >
              <p className="col-span-5 text-sm font-medium text-on-surface group-hover:text-primary transition-colors truncate pr-4">
                {p.title}
              </p>
              <div className="col-span-2">
                <span className="tag">{p.category}</span>
              </div>
              <span className="col-span-2 text-sm text-on-surface-variant text-right">{p.upvotes}</span>
              <span className="col-span-2 text-sm text-on-surface-variant text-right">{p.forks}</span>
              <span className="col-span-1 text-xs text-on-surface-variant text-right">{p.date}</span>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}