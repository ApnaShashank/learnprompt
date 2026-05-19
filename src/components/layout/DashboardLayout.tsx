"use client";

import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (status === "unauthenticated") router.push("/auth/signin");
  }, [status, router]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSidebarOpen(false);
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, []);

  if (status === "loading") {
    return (
      <div className="flex h-screen overflow-hidden bg-background text-on-surface">
        {/* Sidebar Skeleton */}
        <aside className="fixed left-0 top-0 h-screen w-56 bg-surface border-r border-outline-variant hidden md:flex flex-col shrink-0">
          <div className="h-14 px-4 flex items-center border-b border-outline-variant">
            <div className="w-7 h-7 rounded-lg bg-surface-container-high animate-pulse" />
            <div className="h-3 w-20 bg-surface-container-high rounded ml-3 animate-pulse" />
          </div>
          <div className="flex-1 p-4 space-y-6">
            <div className="space-y-2">
              <div className="h-2 w-10 bg-surface-container-high rounded animate-pulse" />
              <div className="space-y-1">
                <div className="h-8 bg-surface-container-high/50 rounded animate-pulse" />
                <div className="h-8 bg-surface-container-high/50 rounded animate-pulse" />
                <div className="h-8 bg-surface-container-high/50 rounded animate-pulse" />
              </div>
            </div>
            <div className="space-y-2">
              <div className="h-2 w-8 bg-surface-container-high rounded animate-pulse" />
              <div className="space-y-1">
                <div className="h-8 bg-surface-container-high/50 rounded animate-pulse" />
                <div className="h-8 bg-surface-container-high/50 rounded animate-pulse" />
                <div className="h-8 bg-surface-container-high/50 rounded animate-pulse" />
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content Skeleton */}
        <div className="flex flex-col flex-1 md:ml-56">
          <header className="h-14 border-b border-outline-variant bg-surface px-6 flex items-center justify-between shrink-0">
            <div className="h-4 w-32 bg-surface-container-high rounded animate-pulse" />
            <div className="w-8 h-8 rounded-full bg-surface-container-high animate-pulse" />
          </header>

          <main className="flex-1 p-6 space-y-6 overflow-y-auto">
            <div className="space-y-2 max-w-sm">
              <div className="h-5 w-40 bg-surface-container-high rounded animate-pulse" />
              <div className="h-3.5 w-60 bg-surface-container-high/60 rounded animate-pulse" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="card h-36 bg-surface-container/60 border border-outline-variant animate-pulse p-4 space-y-3">
                  <div className="w-8 h-8 rounded bg-surface-container-high" />
                  <div className="h-3.5 w-24 bg-surface-container-high rounded" />
                  <div className="h-2.5 w-3/4 bg-surface-container-high/60 rounded" />
                </div>
              ))}
            </div>

            <div className="card bg-surface-container/40 border border-outline-variant p-6 space-y-4">
              <div className="h-4 w-28 bg-surface-container-high rounded animate-pulse" />
              <div className="space-y-3">
                <div className="h-10 bg-surface-container-high/40 rounded animate-pulse" />
                <div className="h-10 bg-surface-container-high/40 rounded animate-pulse" />
                <div className="h-10 bg-surface-container-high/40 rounded animate-pulse" />
              </div>
            </div>
          </main>
        </div>
      </div>
    );
  }

  if (!session) return null;

  return (
    <div className="flex h-screen overflow-hidden bg-background text-on-surface">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex flex-col flex-1 md:ml-56 overflow-y-auto">
        <Header onMenuOpen={() => setSidebarOpen(true)} />
        <main className="flex-1 pt-14">{children}</main>
      </div>
    </div>
  );
}
