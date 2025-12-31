import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "Pastebin Lite",
  description: "A minimal pastebin clone with TTL and view limits",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-100 text-gray-900">
        {/* Header */}
        <header className="bg-blue-600 text-white shadow">
          <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
            <h1 className="text-xl font-bold tracking-wide">PASTEBIN</h1>
            <nav className="flex gap-6">
              <Link
                href="/"
                className="hover:text-blue-200 transition font-medium"
              >
                Home
              </Link>
              <Link
                href="/create"
                className="hover:text-blue-200 transition font-medium"
              >
                Create
              </Link>
            </nav>
          </div>
        </header>

        {/* Main content */}
        <main className="max-w-5xl mx-auto px-4 py-8">{children}</main>

        {/* Footer */}
        <footer className="bg-gray-200 text-gray-700 mt-10">
          <div className="max-w-5xl mx-auto px-4 py-4 text-sm text-center">
            © {new Date().getFullYear()} Pastebin Lite — Built for assignment
          </div>
        </footer>
      </body>
    </html>
  );
}