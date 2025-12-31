"use client";

export default function PasteClient({ paste }: { paste: any }) {
  function handleCopy() {
    if (paste?.content) {
      navigator.clipboard.writeText(paste.content);
      alert("Copied to clipboard ✅");
    }
  }

  return (
    <div className="max-w-3xl mx-auto mt-10 p-8 bg-white rounded-xl shadow-lg border border-gray-200">
      <h1 className="text-2xl font-semibold text-gray-900 mb-6">
        Paste ID: {paste.id}
      </h1>

      <pre className="bg-gray-50 border border-gray-300 rounded-lg p-4 overflow-x-auto text-sm font-mono text-gray-800">
        {paste.content || "No content available"}
      </pre>

      <button
        onClick={handleCopy}
        className="mt-6 w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold py-3 rounded-lg shadow-md hover:opacity-90 transition"
      >
        Copy to Clipboard
      </button>

      <div className="mt-6 text-sm text-gray-700 space-y-1">
        <p>
          <span className="font-medium">Views left:</span>{" "}
          {paste.remaining_views ?? "∞"}
        </p>
        <p>
          <span className="font-medium">Expires at:</span>{" "}
          {typeof window !== "undefined" && paste.expires_at
            ? new Date(paste.expires_at).toLocaleString()
            : paste.expires_at ?? "∞"}
        </p>
      </div>
    </div>
  );
}