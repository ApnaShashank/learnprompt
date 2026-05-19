"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const navGroups = [
  {
    title: "Platform",
    links: [
      { href: "/dashboard", icon: "space_dashboard", label: "Overview" },
      { href: "/learn", icon: "school", label: "Learn" },
      { href: "/feed", icon: "dynamic_feed", label: "Social Feed" },
      { href: "/leaderboard", icon: "leaderboard", label: "Leaderboard" },
    ],
  },
  {
    title: "Tools",
    links: [
      { href: "/tools/enhancer", icon: "auto_fix_high", label: "Enhancer" },
      { href: "/tools/analyzer", icon: "analytics", label: "Analyzer" },
      { href: "/tools/lab", icon: "science", label: "Prompt Lab" },
      { href: "/tools/clinic", icon: "healing", label: "Clinic" },
      { href: "/tools/generator", icon: "smart_toy", label: "Generator" },
      { href: "/tools/compare", icon: "compare_arrows", label: "A/B Compare" },
      { href: "/publish", icon: "upload", label: "Publish" },
    ],
  },
  {
    title: "Community",
    links: [
      { href: "/forum", icon: "forum", label: "Forum" },
      { href: "/marketplace", icon: "storefront", label: "Marketplace" },
      { href: "/templates", icon: "library_books", label: "Templates" },
      { href: "/blog", icon: "article", label: "Blog" },
      { href: "/use-cases", icon: "lightbulb", label: "Use Cases" },
    ],
  },
  {
    title: "Account",
    links: [
      { href: "/profile", icon: "person", label: "Profile" },
      { href: "/history", icon: "history", label: "History" },
      { href: "/credits", icon: "payments", label: "Billing" },
      { href: "/extension", icon: "extension", label: "Extension" },
    ],
  },
];

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname();
  const { data: session } = useSession();
  const isAdmin = (session as any)?.user?.role === "admin";

  const NavLink = ({
    href,
    icon,
    label,
  }: {
    href: string;
    icon: string;
    label: string;
  }) => {
    const active = pathname === href;
    return (
      <Link
        href={href}
        onClick={onClose}
        className={`flex items-center gap-2.5 px-3 py-2 rounded-md text-sm transition-colors ${
          active
            ? "nav-active font-medium"
            : "text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high"
        }`}
      >
        <span
          className="material-symbols-outlined shrink-0"
          style={{ fontSize: 16, fontVariationSettings: active ? "'FILL' 1" : "'FILL' 0" }}
        >
          {icon}
        </span>
        <span className="truncate">{label}</span>
      </Link>
    );
  };

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-30 md:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed left-0 top-0 h-screen w-56 z-40 bg-surface border-r border-outline-variant flex flex-col
          transition-transform duration-200 ease-out
          md:translate-x-0 ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        {/* Logo */}
        <div className="h-14 px-4 flex items-center justify-between border-b border-outline-variant shrink-0">
          <Link
            href="/"
            onClick={onClose}
            className="flex items-center gap-2 group"
          >
            <div className="w-7 h-7 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
              <span
                className="material-symbols-outlined text-primary"
                style={{ fontSize: 16 }}
              >
                auto_fix_high
              </span>
            </div>
            <span className="font-semibold text-sm tracking-tight">
              LearnPrompt
            </span>
          </Link>
          <button
            onClick={onClose}
            className="md:hidden p-1 rounded-md text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors"
          >
            <span className="material-symbols-outlined" style={{ fontSize: 16 }}>
              close
            </span>
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-4 px-2 custom-scrollbar">
          {navGroups.map((group, i) => (
            <div key={i} className={i > 0 ? "mt-6" : ""}>
              <p className="section-label px-3 mb-1">{group.title}</p>
              <div className="space-y-0.5">
                {group.links.map((l) => (
                  <NavLink key={l.href} {...l} />
                ))}
                {group.title === "Account" && isAdmin && (
                  <NavLink
                    href="/admin"
                    icon="admin_panel_settings"
                    label="Admin"
                  />
                )}
              </div>
            </div>
          ))}
        </nav>

        {/* Footer */}
        <div className="border-t border-outline-variant px-2 py-3 space-y-0.5 shrink-0">
          <NavLink href="/docs" icon="menu_book" label="Documentation" />
          {session ? (
            <button
              onClick={() => signOut({ callbackUrl: "/auth/signin" })}
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-md text-sm text-on-surface-variant hover:text-error hover:bg-error-container/30 transition-colors"
            >
              <span className="material-symbols-outlined shrink-0" style={{ fontSize: 16 }}>
                logout
              </span>
              <span>Sign out</span>
            </button>
          ) : (
            <Link
              href="/auth/signin"
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-md text-sm text-primary hover:bg-primary-container/40 transition-colors font-medium"
            >
              <span className="material-symbols-outlined shrink-0" style={{ fontSize: 16 }}>
                login
              </span>
              <span>Sign In</span>
            </Link>
          )}
        </div>
      </aside>
    </>
  );
}
