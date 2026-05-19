"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/auth/signin");
    } else if (status === "authenticated" && (session?.user as any)?.role !== "admin") {
      router.push("/dashboard");
    }
  }, [status, session, router]);

  if (status === "loading" || (session?.user as any)?.role !== "admin") {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <span className="material-symbols-outlined text-xl text-primary animate-spin">sync</span>
      </div>
    );
  }

  const navItems = [
    { name: "Dashboard", path: "/admin", icon: "dashboard" },
    { name: "Users", path: "/admin/users", icon: "group" },
    { name: "Prompts", path: "/admin/prompts", icon: "article" },
    { name: "Content", path: "/admin/content", icon: "moderator" },
    { name: "Analytics", path: "/admin/analytics", icon: "analytics" },
  ];

  return (
    <div className="min-h-screen bg-background text-on-surface">
      {/* Admin Sidebar */}
      <aside className="fixed left-0 top-0 h-full w-64 bg-surface border-r border-outline-variant z-50 flex flex-col justify-between">
        <div>
          {/* Logo */}
          <div className="px-6 h-14 border-b border-outline-variant flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-xl">admin_panel_settings</span>
            <span className="text-xs font-semibold uppercase tracking-widest text-on-surface">Admin Panel</span>
          </div>

          <nav className="p-4 space-y-1">
            {navItems.map((item) => {
              const isActive = pathname === item.path;
              return (
                <Link
                  key={item.path}
                  href={item.path}
                  className={`flex items-center gap-3 px-3 py-2 rounded-md transition-colors ${
                    isActive
                      ? "bg-surface-container-high text-primary font-medium"
                      : "text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high"
                  }`}
                >
                  <span className="material-symbols-outlined text-sm">{item.icon}</span>
                  <span className="text-xs">{item.name}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Footer info & Logout */}
        <div className="p-4 border-t border-outline-variant bg-surface-container/20">
          <div className="flex items-center gap-2.5 px-2 py-1.5 mb-2">
            <div className="w-7 h-7 rounded-full bg-primary flex items-center justify-center shrink-0">
              <span className="text-2xs font-bold text-on-primary">{session?.user?.name?.charAt(0)}</span>
            </div>
            <div className="min-w-0">
              <p className="text-xs font-medium text-on-surface truncate">{session?.user?.name}</p>
              <p className="text-2xs text-on-surface-variant truncate">{session?.user?.email}</p>
            </div>
          </div>
          <button
            onClick={() => signOut({ callbackUrl: '/auth/signin' })}
            className="w-full flex items-center gap-2.5 px-2 py-1.5 rounded text-on-surface-variant hover:text-error hover:bg-error-container/10 transition-colors"
          >
            <span className="material-symbols-outlined text-sm">logout</span>
            <span className="text-xs">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="pl-64 min-h-screen">
        {children}
      </main>
    </div>
  );
}
