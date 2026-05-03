import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: "VoteFlow Learn - Transparent Election Education",
  description:
    "Interactive learning system for understanding election processes, timelines, and transparency.",
  openGraph: {
    title: "VoteFlow Learn",
    description: "Learn how elections work transparently",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-200 shadow-sm">
          <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
            <Link
              href="/"
              className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent hover:opacity-80 transition-opacity"
              aria-label="VoteFlow Learn Home"
            >
              🗳️ VoteFlow Learn
            </Link>
            <div className="flex gap-6 text-sm font-semibold">
              <Link
                href="/"
                className="text-gray-700 hover:text-blue-600 transition-colors hover:underline underline-offset-4"
                aria-label="Go to Home page"
              >
                Home
              </Link>
              <Link
                href="/learn"
                className="text-gray-700 hover:text-blue-600 transition-colors hover:underline underline-offset-4"
                aria-label="Go to Learn page"
              >
                Learn
              </Link>
              <Link
                href="/timeline"
                className="text-gray-700 hover:text-blue-600 transition-colors hover:underline underline-offset-4"
                aria-label="Go to Timeline page"
              >
                Timeline
              </Link>
            </div>
          </nav>
        </header>

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {children}
        </main>

        <footer className="bg-gradient-to-r from-gray-900 to-gray-800 text-white mt-16 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
              <div>
                <h3 className="font-bold text-lg mb-4">About</h3>
                <p className="text-gray-400 text-sm">
                  VoteFlow Learn - Making election processes transparent and understandable.
                </p>
              </div>
              <div>
                <h3 className="font-bold text-lg mb-4">Features</h3>
                <ul className="space-y-2 text-sm text-gray-400">
                  <li>✓ Interactive Modules</li>
                  <li>✓ Visual Timeline</li>
                  <li>✓ AI Assistant</li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold text-lg mb-4">Standards</h3>
                <ul className="space-y-2 text-sm text-gray-400">
                  <li>✓ WCAG AA Accessible</li>
                  <li>✓ Fully Tested</li>
                  <li>✓ Security Verified</li>
                </ul>
              </div>
            </div>
            <div className="border-t border-gray-700 pt-8 text-center text-sm text-gray-400">
              <p>🇮🇳 VoteFlow Learn - Transparent Election Education System</p>
              <p className="mt-2">
                Built with ❤️ for democratic transparency | v1.0.0 Production Ready
              </p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
