"use client";

import { useState } from "react";

export default function CreatePastePage() {
  const [content, setContent] = useState("");
  const [ttl, setTtl] = useState("");
  const [maxViews, setMaxViews] = useState("");
  const [createdId, setCreatedId] = useState<string | null>(null);

  async function createPaste() {
    const res = await fetch("/api/pastes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        content,
        ttl_seconds: ttl ? Number(ttl) : null,
        max_views: maxViews ? Number(maxViews) : null,
      }),
    });

    const data = await res.json();
    if (res.ok) {
      setCreatedId(data.id); // ✅ use the real ID returned by API
      setContent("");
    }
  }

  return (
    <main className="min-h-screen bg-neutral-50 px-8 py-10">
      <div className="mx-auto max-w-6xl space-y-8">
        <header className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold">Create Paste</h1>
        </header>

        <section className="rounded-xl border bg-white p-6 shadow-sm">
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Write your paste here..."
            className="h-96 w-full resize-none rounded-lg border px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-black"
          />
        </section>

        <section className="flex flex-wrap items-end gap-6">
          <div className="flex flex-col gap-1">
            <label className="text-xs text-neutral-500">TTL (seconds)</label>
            <input
              value={ttl}
              onChange={(e) => setTtl(e.target.value)}
              className="w-40 rounded-md border px-3 py-2 text-sm"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs text-neutral-500">Max Views</label>
            <input
              value={maxViews}
              onChange={(e) => setMaxViews(e.target.value)}
              className="w-40 rounded-md border px-3 py-2 text-sm"
            />
          </div>

          <button
            onClick={createPaste}
            className="rounded-md bg-black px-6 py-2 text-sm text-white hover:bg-neutral-800"
          >
            Create
          </button>
        </section>

        {createdId && (
          <section className="rounded-lg border bg-white p-4 text-sm">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <span>
                <strong>ID:</strong> {createdId}
              </span>
              {/* ✅ Dynamic link using real ID */}
              <a href={`/p/${createdId}`} className="text-black underline">
                Open
              </a>
            </div>
          </section>
        )}
      </div>
    </main>
  );
}