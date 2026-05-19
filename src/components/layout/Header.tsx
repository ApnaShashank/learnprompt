"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { useSession } from "next-auth/react";
import ThemeToggle from "@/components/common/ThemeToggle";
import Image from "next/image";

interface HeaderProps {
  onMenuOpen: () => void;
}

const titles: Record<string, string> = {
  "/dashboard":       "Overview",
  "/learn":           "Learn",
  "/feed":            "Feed",
  "/leaderboard":     "Leaderboard",
  "/tools/enhancer":  "Prompt Enhancer",
  "/tools/analyzer":  "Analyzer",
  "/tools/lab":       "Prompt Lab",
  "/tools/clinic":    "Clinic",
  "/tools/generator": "Generator",
  "/tools/compare":   "A/B Compare",
  "/publish":         "Publish",
  "/forum":           "Forum",
  "/marketplace":     "Marketplace",
  "/templates":       "Templates",
  "/blog":            "Blog",
  "/use-cases":       "Use Cases",
  "/profile":         "Profile",
  "/history":         "History",
  "/credits":         "Billing",
  "/extension":       "Extension",
  "/docs":            "Documentation",
  "/admin":           "Admin",
};

export default function Header({ onMenuOpen }: HeaderProps) {
  const [searchFocused, setSearchFocused] = useState(false);
  const pathname = usePathname();
  const { data: session, status } = useSession();

  const title =
    titles[pathname] ||
    pathname.split("/").pop()?.replace(/-/g, " ") ||
    "Overview";

  return (
    <header className="fixed top-0 right-0 left-0 md:left-56 h-14 z-30 glass-header flex items-center px-4 gap-4">
      {/* Mobile menu btn */}
      <button
        onClick={onMenuOpen}
        className="md:hidden p-1.5 rounded-md text-on-surface-variant hover:bg-surface-container-high transition-colors"
      >
        <span className="material-symbols-outlined" style={{ fontSize: 20 }}>
          menu
        </span>
      </button>

      {/* Page title */}
      <h1 className="font-semibold text-sm text-on-surface capitalize shrink-0">
        {title}
      </h1>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Search */}
      <div
        className={`hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-md border transition-colors ${
          searchFocused
            ? "border-primary bg-surface-container-high"
            : "border-outline-variant bg-surface-container"
        }`}
        style={{ minWidth: 180 }}
      >
        <span
          className="material-symbols-outlined text-on-surface-variant shrink-0"
          style={{ fontSize: 16 }}
        >
          search
        </span>
        <input
          onFocus={() => setSearchFocused(true)}
          onBlur={() => setSearchFocused(false)}
          className="bg-transparent text-sm text-on-surface placeholder:text-on-surface-variant outline-none w-full"
          placeholder="Search..."
          type="text"
        />
        <span className="text-2xs text-on-surface-variant border border-outline-variant px-1 rounded hidden md:block">
          ⌘K
        </span>
      </div>

      {/* Theme Toggle */}
      <ThemeToggle />

      {/* Notification */}
      <button className="relative p-1.5 rounded-md text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface transition-colors">
        <span className="material-symbols-outlined" style={{ fontSize: 18 }}>
          notifications
        </span>
        <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-primary rounded-full" />
      </button>

      {/* Profile */}
      {status === "authenticated" && (
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full border border-outline-variant relative overflow-hidden shrink-0">
            <Image
              src={`https://api.dicebear.com/7.x/initials/svg?seed=${session.user?.name || "U"}&backgroundColor=8b5cf6`}
              alt="avatar"
              fill
              sizes="28px"
              className="object-cover"
            />
          </div>
          <span className="hidden md:block text-sm font-medium text-on-surface max-w-[120px] truncate">
            {session.user?.name}
          </span>
        </div>
      )}
    </header>
  );
}
