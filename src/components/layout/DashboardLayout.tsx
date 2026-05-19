"use client";

import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [limitExceeded, setLimitExceeded] = useState(false);
  const [usageCount, setUsageCount] = useState(0);

  // Initialize and track usage
  useEffect(() => {
    if (status === "loading") return;

    if (status === "authenticated") {
      setLimitExceeded(false);
      return;
    }

    // Get current usage count for guest
    const getCount = () => parseInt(localStorage.getItem("guest_usage_count") || "0", 10);
    const initialCount = getCount();
    setUsageCount(initialCount);

    if (initialCount >= 5) {
      setLimitExceeded(true);
    }

    // Intercept fetch calls on the window object to track feature api usages
    const originalFetch = window.fetch;
    window.fetch = async function (input, init) {
      const url = typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
      
      const isFeatureApi =
        url.includes("/api/enhance") ||
        url.includes("/api/analyze") ||
        url.includes("/api/generate") ||
        url.includes("/api/clinic") ||
        url.includes("/api/compare") ||
        url.includes("/api/upload") ||
        url.includes("/api/lab");

      if (isFeatureApi && !session) {
        const currentCount = getCount();
        if (currentCount >= 5) {
          setLimitExceeded(true);
          return new Response(
            JSON.stringify({ error: "Free usage limit exceeded. Please register or log in." }),
            { status: 403, headers: { "Content-Type": "application/json" } }
          );
        }
        
        const newCount = currentCount + 1;
        localStorage.setItem("guest_usage_count", newCount.toString());
        setUsageCount(newCount);
        
        if (newCount >= 5) {
          setTimeout(() => setLimitExceeded(true), 800); // Show modal shortly after response
        }
      }

      return originalFetch.apply(this, arguments as any);
    };

    return () => {
      window.fetch = originalFetch;
    };
  }, [status, session]);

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

  return (
    <div className="flex h-screen overflow-hidden bg-background text-on-surface relative">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex flex-col flex-1 md:ml-56 overflow-y-auto">
        <Header onMenuOpen={() => setSidebarOpen(true)} />
        <main className="flex-1 pt-14">{children}</main>
      </div>

      {/* Usage Limit Exceeded Modal */}
      {limitExceeded && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-background/80 backdrop-blur-md transition-opacity">
          <div className="card max-w-md w-full p-8 border border-primary/20 text-center relative overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-200">
            {/* Background Accent Gradients */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl -z-10" />
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-secondary/10 rounded-full blur-3xl -z-10" />

            {/* Icon */}
            <div className="w-14 h-14 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-6">
              <span className="material-symbols-outlined text-primary" style={{ fontSize: 28 }}>
                lock_open
              </span>
            </div>

            {/* Content */}
            <h3 className="text-xl font-bold text-on-surface mb-2">
              Free Usage Limit Reached
            </h3>
            <p className="text-sm text-on-surface-variant mb-6 leading-relaxed">
              You have used our prompt tools 5 times as a guest. Please sign in or create a free account to unlock unlimited access and continue optimizing your prompts.
            </p>

            {/* Actions */}
            <div className="flex flex-col gap-3">
              <Link
                href="/auth/signup"
                className="btn-primary w-full justify-center py-2.5 font-medium"
              >
                Create Free Account
              </Link>
              <Link
                href="/auth/signin"
                className="btn-secondary w-full justify-center py-2.5 font-medium border-outline-variant hover:border-outline"
              >
                Sign In to Existing Account
              </Link>
              <Link
                href="/"
                className="text-xs text-on-surface-variant hover:text-primary transition-colors mt-2"
              >
                Back to Home Page
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
