import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: {
    default: "Lovable Apps Directory — Discover the Best Apps Built with Lovable",
    template: "%s | Lovable Apps",
  },
  description:
    "Browse the ultimate directory of apps built with Lovable. Discover AI assistants, productivity tools, social apps, and more — all created with the Lovable app builder.",
  keywords: [
    "Lovable apps",
    "Lovable directory",
    "apps built with Lovable",
    "Lovable app builder",
    "no-code apps",
  ],
  openGraph: {
    title: "Lovable Apps Directory",
    description: "Discover the best apps built with Lovable",
    type: "website",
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
        <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
          <nav className="container-page flex items-center justify-between h-16">
            <Link href="/" className="text-xl font-bold text-brand-600">
              Lovable Apps
            </Link>
            <div className="flex items-center gap-6 text-sm font-medium">
              <Link
                href="/categories/ai-assistants"
                className="text-gray-600 hover:text-brand-600 transition-colors"
              >
                AI Assistants
              </Link>
              <Link
                href="/categories/productivity"
                className="text-gray-600 hover:text-brand-600 transition-colors"
              >
                Productivity
              </Link>
              <Link
                href="/categories/social"
                className="text-gray-600 hover:text-brand-600 transition-colors"
              >
                Social
              </Link>
            </div>
          </nav>
        </header>
        <main>{children}</main>
        <footer className="bg-white border-t border-gray-200 mt-20">
          <div className="container-page py-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  Lovable Apps
                </h3>
                <p className="text-sm text-gray-500">
                  The ultimate directory of apps built with Lovable. Discover,
                  explore, and get inspired.
                </p>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-gray-900 mb-3 uppercase tracking-wider">
                  Categories
                </h4>
                <ul className="space-y-2">
                  <li>
                    <Link
                      href="/categories/ai-assistants"
                      className="text-sm text-gray-500 hover:text-brand-600 transition-colors"
                    >
                      AI Assistants
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/categories/productivity"
                      className="text-sm text-gray-500 hover:text-brand-600 transition-colors"
                    >
                      Productivity
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/categories/social"
                      className="text-sm text-gray-500 hover:text-brand-600 transition-colors"
                    >
                      Social
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-gray-900 mb-3 uppercase tracking-wider">
                  Built With
                </h4>
                <p className="text-sm text-gray-500">
                  All apps in this directory are built using{" "}
                  <a
                    href="https://lovable.dev"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brand-600 hover:underline"
                  >
                    Lovable
                  </a>
                  , the AI-powered app builder.
                </p>
              </div>
            </div>
            <div className="border-t border-gray-200 mt-8 pt-8 text-center text-sm text-gray-400">
              &copy; {new Date().getFullYear()} Lovable Apps Directory. All
              rights reserved.
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}