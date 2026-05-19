"use client";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Link from "next/link";
import { useState } from "react";

const stats = [
  { value: "500k+", label: "Prompts generated" },
  { value: "50k+", label: "Active engineers" },
  { value: "18+", label: "Specialized tools" },
  { value: "99.9%", label: "Uptime SLA" },
];

const partners = [
  { name: "OpenAI", logo: "bolt" },
  { name: "Anthropic", logo: "psychology" },
  { name: "Google", logo: "language" },
  { name: "Meta", logo: "hub" },
  { name: "Microsoft", logo: "cloud" },
  { name: "Hugging Face", logo: "token" },
];

const bentoFeatures = [
  {
    tag: "A/B Testing",
    title: "Find the perfect architecture",
    desc: "Compare output probabilities across Claude, GPT-4o, and Gemini simultaneously side-by-side.",
    className: "md:col-span-2",
    element: (
      <div className="mt-4 flex gap-3 overflow-hidden select-none">
        <div className="flex-1 min-w-[140px] card bg-surface p-3 text-left border-outline">
          <span className="text-[10px] uppercase font-semibold text-primary">Model A</span>
          <p className="text-2xs font-mono text-on-surface-variant mt-1">GPT-4o output matches prompt parameters...</p>
        </div>
        <div className="flex-1 min-w-[140px] card bg-surface p-3 text-left border-primary/30">
          <span className="text-[10px] uppercase font-semibold text-accent">Model B</span>
          <p className="text-2xs font-mono text-on-surface-variant mt-1">Claude 3.5 output shows 12% higher density...</p>
        </div>
      </div>
    ),
  },
  {
    tag: "Integrations",
    title: "Export in seconds",
    desc: "Export raw prompt models as JSON configs, Python scripts, or direct API endpoints.",
    className: "md:col-span-1",
    element: (
      <div className="mt-4 flex items-center justify-center p-3 rounded-lg bg-surface-container-high border border-outline-variant">
        <span className="material-symbols-outlined text-4xl text-primary animate-pulse">folder_zip</span>
      </div>
    ),
  },
  {
    tag: "Analysis",
    title: "Deep Quality Scoring",
    desc: "Track token density, semantic drift, template clarity, and prompt health automatically.",
    className: "md:col-span-1",
    element: (
      <div className="mt-4 space-y-2">
        <div className="flex justify-between text-2xs">
          <span>Clarity Score</span>
          <span className="text-primary font-bold">94/100</span>
        </div>
        <div className="h-1.5 w-full bg-outline-variant rounded-full overflow-hidden">
          <div className="h-full bg-primary rounded-full" style={{ width: "94%" }} />
        </div>
      </div>
    ),
  },
  {
    tag: "Publishing",
    title: "Engage with the Community",
    desc: "Fork community-grade prompts, publish templates, and share visual models.",
    className: "md:col-span-2",
    element: (
      <div className="mt-4 flex gap-2 flex-wrap">
        {["#cinematic", "#coding", "#copywriting", "#analysis"].map((t) => (
          <span key={t} className="tag text-[10px]">{t}</span>
        ))}
      </div>
    ),
  },
];

const faqs = [
  {
    q: "What models are supported?",
    a: "We support all major foundation models including OpenAI GPT-4o/GPT-4, Anthropic Claude 3.5 Sonnet, Google Gemini 1.5 Pro, and open models like Llama 3.1 70B.",
  },
  {
    q: "Can I export prompts directly to my codebase?",
    a: "Yes! Every prompt formula can be copied as pure raw format, JSON configurations, or fetched dynamically in your production backend using our official API endpoints.",
  },
  {
    q: "How does the Prompt Enhancer work?",
    a: "The Enhancer uses advanced metadata instruction sets to automatically insert constraints, variable definitions, and structural outputs into your raw ideas, improving quality instantly.",
  },
  {
    q: "Is there a free trial or credit package?",
    a: "Yes! Every signup gets 100 free testing credits. No credit card is required. You can upgrade to our paid monthly plan whenever you need more volume.",
  },
];

export default function HomePage() {
  const [billing, setBilling] = useState<"monthly" | "yearly">("monthly");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <>
      <Navbar />
      <main className="pt-14 bg-background text-on-surface">
        
        {/* Hero Section */}
        <section className="relative flex flex-col items-center text-center px-4 pt-16 pb-12 dot-grid overflow-hidden">
          {/* Radial Blue Glow Background */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background pointer-events-none" />
          
          <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
            
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight leading-[1.08] mb-6">
              Turn Ideas into<br />
              <span className="text-primary">Production Prompts</span>
            </h1>
            
            <p className="text-sm sm:text-base text-on-surface-variant max-w-xl mx-auto leading-relaxed mb-10">
              Build, optimize, test, and host high-performance AI prompts. The complete integrated environment for prompt engineers and software developers.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-3 justify-center mb-16">
              <Link href="/dashboard" className="btn-primary text-xs px-8 py-3 font-semibold shadow-md shadow-primary/20 hover:scale-[1.02] transition-transform">
                Get Started Free
              </Link>
              <Link href="/feed" className="btn-ghost text-xs px-8 py-3 font-semibold">
                Browse Social Feed
              </Link>
            </div>

            {/* Dashboard Mock Representation */}
            <div className="w-full max-w-4xl rounded-xl border border-outline-variant bg-surface-container/60 p-1.5 shadow-2xl relative">
              <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
              <div className="rounded-lg bg-background/90 border border-outline-variant/60 overflow-hidden text-left">
                <div className="h-10 px-4 border-b border-outline-variant flex items-center gap-2 bg-surface-container-low">
                  <div className="flex gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-error/40" />
                    <span className="w-2.5 h-2.5 rounded-full bg-on-surface-variant/20" />
                    <span className="w-2.5 h-2.5 rounded-full bg-primary/20" />
                  </div>
                  <div className="h-4 w-40 bg-surface-container-high rounded mx-auto animate-pulse" />
                </div>
                <div className="p-4 grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Left column inputs */}
                  <div className="md:col-span-1 space-y-3">
                    <div className="h-3 w-16 bg-surface-container-high rounded" />
                    <div className="h-8 bg-surface-container rounded border border-outline-variant" />
                    <div className="h-3 w-20 bg-surface-container-high rounded" />
                    <div className="h-20 bg-surface-container rounded border border-outline-variant" />
                  </div>
                  {/* Right column visualization */}
                  <div className="md:col-span-2 bg-surface-container p-4 rounded-lg border border-outline-variant flex flex-col justify-center items-center text-center min-h-[160px]">
                    <div className="w-12 h-12 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center mb-3">
                      <span className="material-symbols-outlined text-primary text-xl animate-spin">sync</span>
                    </div>
                    <div className="h-3.5 w-32 bg-surface-container-high rounded mb-2" />
                    <div className="h-2.5 w-48 bg-surface-container-high/60 rounded" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Integration / Partners Logo Cloud */}
        <section className="py-10 border-y border-outline-variant bg-surface-container-low/40">
          <div className="max-w-6xl mx-auto px-6 text-center">
            <p className="text-[10px] font-semibold text-on-surface-variant uppercase tracking-wider mb-6">Compatible with all major AI infrastructures</p>
            <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-6">
              {partners.map((p) => (
                <div key={p.name} className="flex items-center gap-2 text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer select-none">
                  <span className="material-symbols-outlined text-sm">{p.logo}</span>
                  <span className="text-xs font-semibold">{p.name}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Bento Grid Feature Section */}
        <section className="py-24 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <p className="section-label mb-3">Capabilities</p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-on-surface">Explore Our Standout Features</h2>
              <p className="text-sm text-on-surface-variant mt-3 max-w-lg mx-auto">
                Everything you need to write, refine, compile, and validate high-quality instructions for large language models.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {bentoFeatures.map((feat, index) => (
                <div
                  key={index}
                  className={`card p-6 flex flex-col justify-between hover:border-primary/40 transition-colors ${feat.className}`}
                >
                  <div>
                    <span className="text-[10px] font-bold text-primary uppercase tracking-wide">{feat.tag}</span>
                    <h3 className="text-base font-bold text-on-surface mt-2 mb-1">{feat.title}</h3>
                    <p className="text-2xs sm:text-xs text-on-surface-variant leading-relaxed">{feat.desc}</p>
                  </div>
                  {feat.element}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Stats Grid */}
        <section className="border-t border-outline-variant bg-surface-container-low/20">
          <div className="max-w-6xl mx-auto px-6 py-16">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {stats.map((s) => (
                <div key={s.label}>
                  <div className="text-3xl md:text-4xl font-bold text-primary">{s.value}</div>
                  <div className="text-2xs font-semibold text-on-surface-variant uppercase tracking-wider mt-2">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Grid */}
        <section className="py-24 px-6 border-t border-outline-variant bg-surface">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <p className="section-label mb-3">Pricing Plans</p>
              <h2 className="text-2xl sm:text-4xl font-bold text-on-surface">Flexible Plans for Every Team</h2>
              <p className="text-xs sm:text-sm text-on-surface-variant mt-2">Scale your prompt operations smoothly as you grow.</p>
              
              {/* Billing Cycle Toggle */}
              <div className="inline-flex items-center gap-1.5 bg-surface-container p-1 rounded-lg border border-outline-variant mt-6">
                <button
                  onClick={() => setBilling("monthly")}
                  className={`px-3 py-1 rounded text-2xs font-medium transition-colors ${billing === "monthly" ? "bg-primary text-on-primary" : "text-on-surface-variant"}`}
                >
                  Monthly
                </button>
                <button
                  onClick={() => setBilling("yearly")}
                  className={`px-3 py-1 rounded text-2xs font-medium transition-colors ${billing === "yearly" ? "bg-primary text-on-primary" : "text-on-surface-variant"}`}
                >
                  Yearly (Save 20%)
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start max-w-5xl mx-auto">
              {/* Hobby */}
              <div className="card p-6 border-outline">
                <h3 className="text-sm font-semibold text-on-surface">Hobby</h3>
                <p className="text-2xs text-on-surface-variant mt-1.5">For prompt enthusiasts and personal experiments.</p>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-3xl font-bold text-on-surface">$0</span>
                  <span className="text-2xs text-on-surface-variant">/mo</span>
                </div>
                <div className="h-px bg-outline-variant my-4" />
                <ul className="space-y-2 text-2xs text-on-surface-variant mb-6">
                  <li className="flex items-center gap-2"><span className="material-symbols-outlined text-primary text-xs">check</span>100 monthly credits</li>
                  <li className="flex items-center gap-2"><span className="material-symbols-outlined text-primary text-xs">check</span>Basic Enhancer tool</li>
                  <li className="flex items-center gap-2"><span className="material-symbols-outlined text-primary text-xs">check</span>Public social feed</li>
                </ul>
                <Link href="/dashboard" className="w-full text-center btn-ghost text-2xs py-2">Get Started</Link>
              </div>

              {/* Pro */}
              <div className="card p-6 border-primary bg-surface-container relative">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-full bg-primary text-on-primary text-[9px] font-semibold uppercase tracking-wider">Most Popular</div>
                <h3 className="text-sm font-semibold text-on-surface">Pro Engine</h3>
                <p className="text-2xs text-on-surface-variant mt-1.5">For professional engineers requiring complete analysis pipelines.</p>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-3xl font-bold text-on-surface">
                    {billing === "monthly" ? "$19" : "$15"}
                  </span>
                  <span className="text-2xs text-on-surface-variant">/mo</span>
                </div>
                <div className="h-px bg-outline-variant my-4" />
                <ul className="space-y-2 text-2xs text-on-surface-variant mb-6">
                  <li className="flex items-center gap-2"><span className="material-symbols-outlined text-primary text-xs">check</span>5,000 monthly credits</li>
                  <li className="flex items-center gap-2"><span className="material-symbols-outlined text-primary text-xs">check</span>A/B Prompt Lab Sandbox</li>
                  <li className="flex items-center gap-2"><span className="material-symbols-outlined text-primary text-xs">check</span>Quality score analysis dashboard</li>
                  <li className="flex items-center gap-2"><span className="material-symbols-outlined text-primary text-xs">check</span>API Access endpoints</li>
                </ul>
                <Link href="/dashboard" className="w-full text-center btn-primary text-2xs py-2">Upgrade to Pro</Link>
              </div>

              {/* Enterprise */}
              <div className="card p-6 border-outline">
                <h3 className="text-sm font-semibold text-on-surface">Enterprise</h3>
                <p className="text-2xs text-on-surface-variant mt-1.5">For teams and organizations requiring advanced control.</p>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-3xl font-bold text-on-surface">Custom</span>
                </div>
                <div className="h-px bg-outline-variant my-4" />
                <ul className="space-y-2 text-2xs text-on-surface-variant mb-6">
                  <li className="flex items-center gap-2"><span className="material-symbols-outlined text-primary text-xs">check</span>Unlimited credits</li>
                  <li className="flex items-center gap-2"><span className="material-symbols-outlined text-primary text-xs">check</span>Dedicated custom API integrations</li>
                  <li className="flex items-center gap-2"><span className="material-symbols-outlined text-primary text-xs">check</span>SSO/SAML security options</li>
                  <li className="flex items-center gap-2"><span className="material-symbols-outlined text-primary text-xs">check</span>24/7 dedicated support team</li>
                </ul>
                <button className="w-full btn-ghost text-2xs py-2 justify-center">Contact Sales</button>
              </div>
            </div>
          </div>
        </section>

        {/* FAQs Section */}
        <section className="py-24 px-6 border-t border-outline-variant">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-14">
              <p className="section-label mb-3">Support</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-on-surface">Frequently Asked Questions</h2>
              <p className="text-xs text-on-surface-variant mt-2">Get answers to the most common queries about our prompt platform.</p>
            </div>

            <div className="space-y-3">
              {faqs.map((faq, i) => (
                <div key={i} className="card overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full flex items-center justify-between p-4 text-left font-medium text-xs text-on-surface hover:bg-surface-container-high transition-colors"
                  >
                    <span>{faq.q}</span>
                    <span className="material-symbols-outlined text-sm transition-transform duration-200" style={{ transform: openFaq === i ? "rotate(180deg)" : "rotate(0)" }}>
                      keyboard_arrow_down
                    </span>
                  </button>
                  {openFaq === i && (
                    <div className="p-4 pt-0 text-2xs text-on-surface-variant leading-relaxed bg-surface-container/20">
                      {faq.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Call To Action */}
        <section className="py-24 px-6 border-t border-outline-variant bg-surface-container-low/40">
          <div className="max-w-xl mx-auto text-center">
            <h2 className="text-2xl sm:text-4xl font-bold text-on-surface tracking-tight mb-4">
              Ready to build better prompts?
            </h2>
            <p className="text-xs sm:text-sm text-on-surface-variant mb-8 leading-relaxed">
              Join 50,000+ prompt engineers shipping production-grade LLM outputs with LearnPrompt.
            </p>
            <Link href="/dashboard" className="btn-primary text-xs px-8 py-3 font-semibold shadow-md shadow-primary/10">
              Get Started For Free
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
