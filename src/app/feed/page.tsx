"use client";

import DashboardLayout from "@/components/layout/DashboardLayout";
import { useState, useEffect } from "react";
import Image from "next/image";

export default function FeedPage() {
  const [activeTab, setActiveTab] = useState("Trending");
  const [activeCategory, setActiveCategory] = useState("All");
  const [activePrompt, setActivePrompt] = useState<string | null>(null);
  const [feedItems, setFeedItems] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [userNames, setUserNames] = useState<Record<string, string>>({});
  const [userCelebrity, setUserCelebrity] = useState<Record<string, string>>({});
  const [likedIds, setLikedIds] = useState<string[]>([]);

  const categories = ["All", "Cinematic", "Portrait", "Surreal", "Anime", "Fashion", "Lifestyle", "Coding", "Writing", "Analytics", "Education", "Marketing", "Other"];
  const tabs = ["Trending", "Latest", "Top"];

  useEffect(() => {
    try {
      const stored = localStorage.getItem("liked_prompts");
      if (stored) {
        setLikedIds(JSON.parse(stored));
      }
    } catch (e) {
      console.error("Failed to load liked prompts:", e);
    }
  }, []);

  useEffect(() => {
    const fetchFeed = async () => {
      setIsLoading(true);
      try {
        const res = await fetch(`/api/feed?sort=${activeTab}&tag=${activeCategory}`);
        const data = await res.json();
        setFeedItems(data);
      } catch (err) {
        console.error("Failed to fetch feed:", err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchFeed();
  }, [activeTab, activeCategory]);

  const handleLike = async (id: string) => {
    const isLiked = likedIds.includes(id);
    const newLiked = isLiked
      ? likedIds.filter((item) => item !== id)
      : [...likedIds, id];
    
    setLikedIds(newLiked);
    localStorage.setItem("liked_prompts", JSON.stringify(newLiked));

    // Optimistic UI update
    setFeedItems((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const currentVotes = parseInt(item.votes.replace(/[^\d]/g, "")) || 0;
          const nextVotes = currentVotes + (isLiked ? -1 : 1);
          return {
            ...item,
            votes: nextVotes >= 1000 ? `${(nextVotes / 1000).toFixed(1)}k` : String(nextVotes),
          };
        }
        return item;
      })
    );

    try {
      const res = await fetch("/api/feed/like", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ promptId: id, action: isLiked ? "unlike" : "like" }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      // Align with server actual upvotes
      setFeedItems((prev) =>
        prev.map((item) => {
          if (item.id === id) {
            return {
              ...item,
              votes: data.votes >= 1000 ? `${(data.votes / 1000).toFixed(1)}k` : String(data.votes),
            };
          }
          return item;
        })
      );
    } catch (err) {
      console.error("Failed to toggle like:", err);
      // Revert state
      setLikedIds(likedIds);
      localStorage.setItem("liked_prompts", JSON.stringify(likedIds));
      // Re-fetch to keep correct values
      const res = await fetch(`/api/feed?sort=${activeTab}&tag=${activeCategory}`);
      const data = await res.json();
      setFeedItems(data);
    }
  };

  const copyToGemini = async (promptText: string, id: string) => {
    let text = promptText;
    if (userNames[id]) text = text.replace(/\[YOUR NAME\]/g, userNames[id]);
    if (userCelebrity[id]) text = text.replace(/\[YOUR FAVORITE CELEBRITY NAME\]/g, userCelebrity[id]);
    await navigator.clipboard.writeText(text);
    window.open("https://gemini.google.com/app", "_blank");

    const n = document.createElement("div");
    n.className = "fixed bottom-6 right-6 z-50 bg-surface-container-highest border border-outline text-on-surface text-xs font-medium px-4 py-2.5 rounded-lg shadow-xl";
    n.innerText = "Prompt copied — paste in Gemini";
    document.body.appendChild(n);
    setTimeout(() => n.remove(), 3000);
  };

  return (
    <DashboardLayout>
      <div className="p-6 max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-lg font-semibold text-on-surface">Social Feed</h2>
            <p className="text-sm text-on-surface-variant mt-0.5">Community prompt architectures</p>
          </div>
          {/* Tabs */}
          <div className="flex items-center gap-1 bg-surface-container p-1 rounded-lg border border-outline-variant">
            {tabs.map((t) => (
              <button
                key={t}
                onClick={() => setActiveTab(t)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                  activeTab === t
                    ? "bg-surface-container-high text-on-surface"
                    : "text-on-surface-variant hover:text-on-surface"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Category filter */}
        <div className="flex gap-2 mb-6 overflow-x-auto no-scrollbar pb-1">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`shrink-0 px-3 py-1.5 rounded-md text-xs font-medium border transition-colors ${
                activeCategory === cat
                  ? "bg-primary text-on-primary border-primary"
                  : "border-outline-variant text-on-surface-variant hover:border-outline hover:text-on-surface"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Feed */}
        <div className="space-y-4">
          {isLoading ? (
            [1, 2, 3].map((i) => (
              <div key={i} className="card h-40 animate-pulse" />
            ))
          ) : feedItems.length === 0 ? (
            <div className="card flex flex-col items-center justify-center py-16 text-center">
              <span className="material-symbols-outlined text-on-surface-variant mb-3" style={{ fontSize: 32 }}>
                search_off
              </span>
              <p className="text-sm text-on-surface-variant">No prompts found in this category</p>
            </div>
          ) : (
            feedItems.map((item: any) => (
              <div
                key={item.id}
                className="card overflow-hidden hover:shadow-md hover:border-primary/20 hover:shadow-primary/5 transition-all duration-300 group/card"
              >
                <div className="flex flex-col md:flex-row items-stretch">
                  {/* Image */}
                  {item.image && (
                    <div className="w-full md:w-64 h-48 md:h-auto shrink-0 overflow-hidden relative min-h-[200px] bg-surface-container-low border-b md:border-b-0 md:border-r border-outline-variant/60 flex items-center justify-center">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 256px"
                        className="object-contain p-2 group-hover/card:scale-105 transition-transform duration-500"
                      />
                    </div>
                  )}

                  <div className="flex-1 p-5 md:p-6 min-w-0 flex flex-col justify-between">
                    <div>
                      {/* Author Header */}
                      <div className="flex items-center justify-between gap-3 mb-3">
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-full overflow-hidden border border-outline-variant shrink-0 relative">
                            <Image
                              src={`https://api.dicebear.com/7.x/initials/svg?seed=${item.author}&backgroundColor=8b5cf6`}
                              alt={item.author}
                              fill
                              sizes="24px"
                              className="object-cover"
                            />
                          </div>
                          <span className="text-xs font-semibold text-on-surface truncate max-w-[140px]">
                            {item.author}
                          </span>
                          <span className="text-[10px] text-on-surface-variant/40">•</span>
                          <span className="text-xs text-on-surface-variant">{item.time}</span>
                        </div>
                        <button className="p-1 rounded-md text-on-surface-variant hover:text-primary hover:bg-surface-container-high transition-colors">
                          <span className="material-symbols-outlined text-[16px]">bookmark</span>
                        </button>
                      </div>

                      {/* Title */}
                      <h3 className="text-base font-bold text-on-surface mb-2 group-hover/card:text-primary transition-colors">
                        {item.title}
                      </h3>

                      {/* Preview Description */}
                      <p className="text-xs text-on-surface-variant leading-relaxed line-clamp-2 mb-4">
                        {item.preview}
                      </p>
                    </div>

                    <div>
                      {/* Dynamic Inputs */}
                      {item.isDynamic && activePrompt === item.id && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-4 bg-surface-container p-3 rounded-lg border border-outline-variant/60">
                          {item.prompt?.includes("[YOUR NAME]") && (
                            <div className="flex flex-col gap-1">
                              <label className="text-[10px] font-semibold text-on-surface-variant uppercase tracking-wider">Your Name</label>
                              <input
                                type="text"
                                placeholder="E.g. Alex"
                                className="input-base text-xs py-1.5 px-2"
                                value={userNames[item.id] || ""}
                                onChange={(e) =>
                                  setUserNames((p) => ({ ...p, [item.id]: e.target.value }))
                                }
                              />
                            </div>
                          )}
                          {item.prompt?.includes("[YOUR FAVORITE CELEBRITY NAME]") && (
                            <div className="flex flex-col gap-1">
                              <label className="text-[10px] font-semibold text-on-surface-variant uppercase tracking-wider">Celebrity</label>
                              <input
                                type="text"
                                placeholder="E.g. Elon Musk"
                                className="input-base text-xs py-1.5 px-2"
                                value={userCelebrity[item.id] || ""}
                                onChange={(e) =>
                                  setUserCelebrity((p) => ({ ...p, [item.id]: e.target.value }))
                                }
                              />
                            </div>
                          )}
                        </div>
                      )}

                      {/* Expanded Code block */}
                      {activePrompt === item.id && (
                        <div className="code-block text-xs mb-4 max-h-48 overflow-y-auto custom-scrollbar whitespace-pre-wrap">
                          {item.prompt}
                        </div>
                      )}

                      {/* Footer Info Row */}
                      <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-outline-variant/60">
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => handleLike(item.id)}
                            className={`flex items-center gap-1.5 text-xs transition-all hover:text-primary ${
                              likedIds.includes(item.id)
                                ? "text-primary font-semibold scale-105"
                                : "text-on-surface-variant"
                            }`}
                          >
                            <span
                              className="material-symbols-outlined"
                              style={{
                                fontSize: 15,
                                fontVariationSettings: likedIds.includes(item.id) ? "'FILL' 1" : "'FILL' 0"
                              }}
                            >
                              thumb_up
                            </span>
                            {item.votes}
                          </button>
                          <div className="flex items-center gap-1 text-xs text-on-surface-variant">
                            <span className="material-symbols-outlined" style={{ fontSize: 15 }}>fork_right</span>
                            {item.forks}
                          </div>
                          <div className="flex gap-1 flex-wrap">
                            {item.tags?.slice(0, 3).map((tag: string) => (
                              <span key={tag} className="tag text-[10px] px-2 py-0.5">{tag}</span>
                            ))}
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={() =>
                              setActivePrompt(activePrompt === item.id ? null : item.id)
                            }
                            className="btn-ghost text-xs py-1 px-3"
                          >
                            {activePrompt === item.id ? "Hide" : "View"}
                          </button>
                          <button
                            onClick={() => copyToGemini(item.prompt, item.id)}
                            className="btn-primary text-xs py-1 px-3"
                          >
                            <span className="material-symbols-outlined" style={{ fontSize: 12 }}>bolt</span>
                            Use in Gemini
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}