import DashboardLayout from "@/components/layout/DashboardLayout";

const products = [
  { title: "SEO Content Machine Pro", author: "Alex Chen", price: "$29", rating: 4.9, sales: 1243, category: "Writing" },
  { title: "Full-Stack Code Reviewer", author: "Sarah J.", price: "$49", rating: 4.8, sales: 892, category: "Coding" },
  { title: "Enterprise Data Analyst Pack", author: "David K.", price: "$99", rating: 4.7, sales: 567, category: "Analytics" },
  { title: "Creative Director Bundle", author: "Priya N.", price: "$39", rating: 4.9, sales: 1102, category: "Creative" },
  { title: "Sales Accelerator System", author: "Luca R.", price: "$69", rating: 4.6, sales: 421, category: "Sales" },
  { title: "Educator's Toolkit", author: "Sofia M.", price: "$19", rating: 4.8, sales: 789, category: "Education" },
];

export default function MarketplacePage() {
  return (
    <DashboardLayout>
      <div className="p-6 max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-lg font-semibold text-on-surface">Marketplace</h2>
            <p className="text-sm text-on-surface-variant mt-0.5">Buy and sell production prompt architectures</p>
          </div>
        </div>

        {/* Search */}
        <div className="flex items-center gap-3 mb-6">
          <div className="flex-1 flex items-center gap-2 px-3 py-2 rounded-md border border-outline-variant bg-surface-container">
            <span className="material-symbols-outlined text-on-surface-variant" style={{ fontSize: 16 }}>search</span>
            <input
              className="bg-transparent text-sm text-on-surface placeholder:text-on-surface-variant outline-none flex-1"
              placeholder="Search marketplace..."
            />
          </div>
          <select className="input-base py-2 w-40 text-sm">
            <option>All categories</option>
            <option>Writing</option>
            <option>Coding</option>
            <option>Analytics</option>
            <option>Creative</option>
          </select>
        </div>

        {/* Products */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {products.map((p) => (
            <div key={p.title} className="card p-5 flex flex-col group hover:border-primary/30 transition-colors">
              <div className="flex items-center justify-between mb-3">
                <span className="tag">{p.category}</span>
                <span className="text-sm font-bold text-on-surface">{p.price}</span>
              </div>
              <h3 className="text-sm font-semibold text-on-surface group-hover:text-primary transition-colors mb-1">
                {p.title}
              </h3>
              <p className="text-xs text-on-surface-variant mb-4">by {p.author}</p>
              <div className="flex items-center gap-3 mb-4 mt-auto">
                <div className="flex items-center gap-1">
                  <span className="text-amber-400 text-xs">★</span>
                  <span className="text-xs text-on-surface-variant">{p.rating}</span>
                </div>
                <span className="dot">·</span>
                <span className="text-xs text-on-surface-variant">{p.sales} sold</span>
              </div>
              <button className="btn-primary text-xs w-full justify-center py-2">
                Purchase
              </button>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}