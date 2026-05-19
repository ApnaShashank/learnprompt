"use client";

import DashboardLayout from "@/components/layout/DashboardLayout";
import { useState } from "react";
import { useRouter } from "next/navigation";

const models = ["GPT-4o", "Claude 3.5 Sonnet", "Gemini 1.5 Pro", "Llama 3.1 70B"];
const categories = ["Cinematic", "Portrait", "Surreal", "Anime", "Fashion", "Lifestyle", "Coding", "Writing", "Analytics", "Education", "Marketing", "Other"];

export default function PublishPage() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [prompt, setPrompt] = useState("");
  const [category, setCategory] = useState("");
  const [model, setModel] = useState("");
  const [tags, setTags] = useState("");
  const [preview, setPreview] = useState("");
  
  // Image Upload State
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imageUrl, setImageUrl] = useState("");
  const [isUploadingImage, setIsUploadingImage] = useState(false);
  const [imageError, setImageError] = useState("");

  const [isPublishing, setIsPublishing] = useState(false);
  const [error, setError] = useState("");

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Local preview
    setImageFile(file);
    setImageError("");
    setIsUploadingImage(true);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to upload image");
      }

      setImageUrl(data.url);
    } catch (err: any) {
      setImageError(err.message || "Failed to upload image to ImageKit");
      setImageFile(null);
    } finally {
      setIsUploadingImage(false);
    }
  };

  const handlePublish = async () => {
    if (!title.trim() || !prompt.trim() || !category) return;
    setIsPublishing(true);
    setError("");

    // Combine category with tags for feed filtering flexibility
    const allTags = tags
      ? [category, ...tags.split(",").map((t) => t.trim()).filter(Boolean)]
      : [category];

    try {
      const res = await fetch("/api/feed", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          preview,
          content: prompt,
          image: imageUrl || undefined,
          tags: allTags,
          model: model || "GPT-4o",
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to publish prompt");
      }

      router.push("/feed");
    } catch (err: any) {
      setError(err.message || "Failed to publish prompt");
    } finally {
      setIsPublishing(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="p-6 max-w-4xl mx-auto">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-on-surface">Publish Prompt</h2>
            <p className="text-sm text-on-surface-variant mt-0.5">Share your prompt formula or visual generation blueprints with the community.</p>
          </div>
        </div>

        {error && (
          <div className="mb-6 px-4 py-3 rounded bg-error-container border border-error/20 text-xs text-error">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          <div className="lg:col-span-2 space-y-4">
            {/* Title */}
            <div>
              <label className="block text-2xs font-semibold text-on-surface-variant mb-1.5 uppercase">Title *</label>
              <input
                className="input-base text-xs py-2"
                placeholder="e.g. SQL Query Optimizer"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>

            {/* Preview */}
            <div>
              <label className="block text-2xs font-semibold text-on-surface-variant mb-1.5 uppercase">Short Preview / Summary</label>
              <input
                className="input-base text-xs py-2"
                placeholder="One-line description shown on the dashboard..."
                value={preview}
                onChange={(e) => setPreview(e.target.value)}
              />
            </div>

            {/* Image Upload */}
            <div>
              <label className="block text-2xs font-semibold text-on-surface-variant mb-1.5 uppercase">Cover Image (Optional)</label>
              <div className="card p-4 flex flex-col items-center justify-center border-dashed border-outline-variant hover:border-primary/50 transition-colors relative min-h-[140px]">
                {isUploadingImage ? (
                  <div className="flex flex-col items-center gap-2">
                    <span className="material-symbols-outlined text-xl text-primary animate-spin">sync</span>
                    <span className="text-2xs text-on-surface-variant">Uploading to ImageKit...</span>
                  </div>
                ) : imageUrl ? (
                  <div className="w-full flex flex-col items-center gap-3">
                    <img src={imageUrl} alt="Preview" className="max-h-[160px] object-contain rounded border border-outline-variant" />
                    <button
                      onClick={() => { setImageUrl(""); setImageFile(null); }}
                      className="text-2xs font-semibold text-error hover:underline flex items-center gap-1"
                    >
                      <span className="material-symbols-outlined text-xs">delete</span>
                      Remove Image
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-col items-center text-center">
                    <span className="material-symbols-outlined text-2xl text-on-surface-variant mb-2">image</span>
                    <span className="text-2xs text-on-surface font-semibold mb-1">Drag and drop or click to upload</span>
                    <span className="text-[10px] text-on-surface-variant">Supports PNG, JPG, WebP</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    />
                  </div>
                )}
              </div>
              {imageError && (
                <p className="text-2xs text-error mt-1">{imageError}</p>
              )}
            </div>

            {/* Prompt body */}
            <div>
              <label className="block text-2xs font-semibold text-on-surface-variant mb-1.5 uppercase">Prompt Content *</label>
              <textarea
                className="input-base text-xs font-mono resize-none"
                rows={10}
                placeholder="Write your full prompt formula here. Use [PLACEHOLDERS] for dynamic variables..."
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
              />
              <div className="flex items-center justify-between mt-1.5 text-2xs text-on-surface-variant">
                <span>{prompt.length} chars · ~{Math.ceil(prompt.length / 4)} tokens</span>
              </div>
            </div>

            {/* Category & Model */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-2xs font-semibold text-on-surface-variant mb-1.5 uppercase">Category *</label>
                <select
                  className="input-base text-xs py-2"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  <option value="">Select category</option>
                  {categories.map((c) => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-2xs font-semibold text-on-surface-variant mb-1.5 uppercase">Target Model</label>
                <select
                  className="input-base text-xs py-2"
                  value={model}
                  onChange={(e) => setModel(e.target.value)}
                >
                  <option value="">Select model</option>
                  {models.map((m) => <option key={m}>{m}</option>)}
                </select>
              </div>
            </div>

            {/* Tags */}
            <div>
              <label className="block text-2xs font-semibold text-on-surface-variant mb-1.5 uppercase">Tags</label>
              <input
                className="input-base text-xs py-2"
                placeholder="Comma-separated: sql, db, optimization"
                value={tags}
                onChange={(e) => setTags(e.target.value)}
              />
            </div>

            {/* Action buttons */}
            <div className="flex gap-3 pt-2">
              <button
                onClick={handlePublish}
                disabled={isPublishing || !title.trim() || !prompt.trim() || !category || isUploadingImage}
                className="btn-primary flex-1 justify-center py-2 text-xs disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {isPublishing ? (
                  <>
                    <span className="material-symbols-outlined animate-spin text-sm">sync</span>
                    Publishing...
                  </>
                ) : (
                  <>
                    <span className="material-symbols-outlined text-sm">upload</span>
                    Publish Formula
                  </>
                )}
              </button>
              <button className="btn-ghost text-xs py-2 px-4">Save Draft</button>
            </div>
          </div>

          {/* Right panel tips */}
          <div className="space-y-4">
            <div className="card p-4">
              <span className="section-label block mb-3">Publishing Guidelines</span>
              <ul className="space-y-2 text-2xs text-on-surface-variant leading-relaxed">
                <li className="flex gap-2">
                  <span className="material-symbols-outlined text-primary shrink-0" style={{ fontSize: 14 }}>check</span>
                  Make the title clear and task-oriented.
                </li>
                <li className="flex gap-2">
                  <span className="material-symbols-outlined text-primary shrink-0" style={{ fontSize: 14 }}>check</span>
                  Always dry-run the prompt in the Lab first.
                </li>
                <li className="flex gap-2">
                  <span className="material-symbols-outlined text-primary shrink-0" style={{ fontSize: 14 }}>check</span>
                  Use capital brackets `[VARIABLE_NAME]` for template slots.
                </li>
                <li className="flex gap-2">
                  <span className="material-symbols-outlined text-primary shrink-0" style={{ fontSize: 14 }}>check</span>
                  Tags help other engineers filter results in the main Feed.
                </li>
              </ul>
            </div>

            <div className="card p-4">
              <span className="section-label block mb-2">Prompt Budget</span>
              <div className="h-1 bg-outline-variant rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary rounded-full transition-all"
                  style={{ width: `${Math.min((prompt.length / 4000) * 100, 100)}%` }}
                />
              </div>
              <p className="text-[10px] text-on-surface-variant mt-1.5">
                {prompt.length} / 4,000 max recommended characters
              </p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}