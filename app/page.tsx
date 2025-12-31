"use client";

import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-neutral-50 px-8 py-10">
      <div className="mx-auto max-w-4xl space-y-12 text-center">
        <header>
          <h1 className="text-3xl font-bold">Pastebin Lite</h1>
          <p className="mt-2 text-neutral-600">
            A simple, elegant way to share text snippets.
          </p>
        </header>

        <section className="flex justify-center gap-6">
          {/* ✅ Only Create and View buttons */}
          <Link
            href="/create"
            className="rounded-md bg-black px-6 py-3 text-sm font-medium text-white hover:bg-neutral-800 transition"
          >
            Create Paste
          </Link>

          <Link
            href="/p/f437184c07124453aae7d214473d2e65"
            className="rounded-md border border-black px-6 py-3 text-sm font-medium text-black hover:bg-neutral-100 transition"
          >
            View Paste
          </Link>
        </section>
      </div>
    </main>
  );
}