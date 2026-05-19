import DashboardLayout from "@/components/layout/DashboardLayout";

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "/month",
    current: false,
    features: ["50 prompts/month", "3 tool access", "Community feed", "Basic templates"],
  },
  {
    name: "Pro",
    price: "$19",
    period: "/month",
    current: true,
    features: ["Unlimited prompts", "All 18 tools", "Priority support", "Full marketplace", "API access", "Team sharing"],
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    current: false,
    features: ["Everything in Pro", "Custom model endpoints", "SSO/SAML", "99.9% SLA", "Dedicated support", "Custom integrations"],
  },
];

const invoices = [
  { date: "May 1, 2026", amount: "$19.00", status: "Paid", desc: "Pro — Monthly" },
  { date: "Apr 1, 2026", amount: "$19.00", status: "Paid", desc: "Pro — Monthly" },
  { date: "Mar 1, 2026", amount: "$19.00", status: "Paid", desc: "Pro — Monthly" },
];

export default function CreditsPage() {
  return (
    <DashboardLayout>
      <div className="p-6 max-w-4xl mx-auto">
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-on-surface">Billing</h2>
          <p className="text-sm text-on-surface-variant mt-0.5">Manage your plan and payment history</p>
        </div>

        {/* Current plan banner */}
        <div className="card p-5 mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-primary/30">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="tag bg-primary/10 text-primary border-primary/20">Pro plan</span>
              <span className="text-2xs text-on-surface-variant">Active</span>
            </div>
            <p className="text-sm text-on-surface-variant">Next billing on Jun 1, 2026</p>
          </div>
          <div className="flex gap-2">
            <button className="btn-ghost text-sm">Cancel plan</button>
            <button className="btn-primary text-sm">Upgrade to Enterprise</button>
          </div>
        </div>

        {/* Plans */}
        <p className="section-label mb-4">Plans</p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
          {plans.map((p) => (
            <div
              key={p.name}
              className={`card p-5 flex flex-col ${p.current ? "border-primary/40" : ""}`}
            >
              <div className="flex items-center justify-between mb-3">
                <p className="font-semibold text-on-surface text-sm">{p.name}</p>
                {p.current && (
                  <span className="tag bg-primary/10 text-primary border-primary/20 text-2xs">Current</span>
                )}
              </div>
              <div className="flex items-end gap-1 mb-4">
                <span className="text-2xl font-bold text-on-surface">{p.price}</span>
                <span className="text-sm text-on-surface-variant pb-1">{p.period}</span>
              </div>
              <ul className="space-y-1.5 mb-6 flex-1">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-xs text-on-surface-variant">
                    <span className="material-symbols-outlined text-primary" style={{ fontSize: 14 }}>check</span>
                    {f}
                  </li>
                ))}
              </ul>
              <button
                className={p.current ? "btn-ghost text-xs w-full justify-center" : "btn-primary text-xs w-full justify-center"}
                disabled={p.current}
              >
                {p.current ? "Current plan" : "Switch plan"}
              </button>
            </div>
          ))}
        </div>

        {/* Invoices */}
        <p className="section-label mb-4">Invoice history</p>
        <div className="card overflow-hidden">
          {invoices.map((inv, i) => (
            <div
              key={i}
              className="flex items-center gap-4 px-4 py-3 border-b border-outline-variant last:border-0"
            >
              <div className="flex-1">
                <p className="text-sm font-medium text-on-surface">{inv.desc}</p>
                <p className="text-xs text-on-surface-variant">{inv.date}</p>
              </div>
              <span className="text-sm font-medium text-on-surface">{inv.amount}</span>
              <span className="tag" style={{ color: "#10b981", borderColor: "#10b981", background: "transparent" }}>
                {inv.status}
              </span>
              <button className="btn-ghost text-xs px-2.5 py-1">
                <span className="material-symbols-outlined" style={{ fontSize: 14 }}>download</span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
