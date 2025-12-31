import { notFound } from "next/navigation";

export default async function PastePage(props: { params: Promise<{ id: string }> }) {
  const { id } = await props.params; // ✅ must await params in Next.js 16

  const baseUrl = process.env.BASE_URL || "http://localhost:3000";
  const res = await fetch(`${baseUrl}/api/pastes/${id}`, { cache: "no-store" });

  if (!res.ok) {
    notFound();
  }

  const paste = await res.json();

  return (
    <main className="min-h-screen bg-neutral-50 px-8 py-10">
      <div className="mx-auto max-w-4xl space-y-6">
        <header>
          <h1 className="text-2xl font-semibold">View Paste</h1>
        </header>

        <section className="rounded-xl border bg-white p-6 shadow-sm">
          <pre className="whitespace-pre-wrap text-sm font-mono text-neutral-800">
            {paste.content}
          </pre>
        </section>

        <footer className="text-sm text-neutral-600">
          Max views: {paste.max_views ?? "∞"} | Expires at:{" "}
          {paste.expires_at ?? "∞"}
        </footer>
      </div>
    </main>
  );
}