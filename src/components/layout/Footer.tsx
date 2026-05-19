import Link from "next/link";

const columns = [
  {
    title: "Platform",
    links: [
      { href: "/feed", label: "Social Feed" },
      { href: "/marketplace", label: "Marketplace" },
      { href: "/templates", label: "Templates" },
      { href: "/leaderboard", label: "Leaderboard" },
    ],
  },
  {
    title: "Resources",
    links: [
      { href: "/docs", label: "Documentation" },
      { href: "/blog", label: "Blog" },
      { href: "/learn", label: "Academy" },
      { href: "/use-cases", label: "Use Cases" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "#", label: "About" },
      { href: "#", label: "Privacy" },
      { href: "#", label: "Terms" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-outline-variant bg-surface">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row gap-12">
          {/* Brand */}
          <div className="shrink-0 max-w-xs">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
                <span className="material-symbols-outlined text-primary" style={{ fontSize: 16 }}>
                  auto_fix_high
                </span>
              </div>
              <span className="font-semibold text-sm">LearnPrompt</span>
            </Link>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              The professional platform for prompt engineering. Build, test, and deploy high-performance AI prompts.
            </p>
          </div>

          {/* Links */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 flex-1">
            {columns.map((col) => (
              <div key={col.title}>
                <p className="section-label mb-3">{col.title}</p>
                <ul className="space-y-2">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <Link
                        href={l.href}
                        className="text-sm text-on-surface-variant hover:text-on-surface transition-colors"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-outline-variant flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-on-surface-variant">
            © 2026 LearnPrompt Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            {["Twitter", "GitHub", "Discord"].map((s) => (
              <a
                key={s}
                href="#"
                className="text-xs text-on-surface-variant hover:text-on-surface transition-colors"
              >
                {s}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
