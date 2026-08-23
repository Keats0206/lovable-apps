import Link from "next/link";
import type { App } from "@/lib/data";

export function AppCard({ app }: { app: App }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow group">
      <div className="flex items-start justify-between mb-3">
        <h3 className="text-lg font-semibold text-gray-900 group-hover:text-brand-600 transition-colors">
          {app.name}
        </h3>
        {app.featured && (
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-brand-50 text-brand-700 border border-brand-200">
            Featured
          </span>
        )}
      </div>
      <p className="text-sm text-gray-500 mb-4 line-clamp-2">
        {app.description}
      </p>
      <div className="flex flex-wrap gap-2 mb-4">
        {app.tags.map((tag) => (
          <span
            key={tag}
            className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium bg-gray-100 text-gray-600"
          >
            {tag}
          </span>
        ))}
      </div>
      <a
        href={app.url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center text-sm font-medium text-brand-600 hover:text-brand-700 transition-colors"
      >
        Visit App
        <svg
          className="ml-1 w-4 h-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
          />
        </svg>
      </a>
    </div>
  );
}

export function CategoryNav() {
  const items = [
    { slug: "ai-assistants", label: "AI Assistants", color: "bg-purple-50 text-purple-700 border-purple-200 hover:bg-purple-100" },
    { slug: "productivity", label: "Productivity", color: "bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100" },
    { slug: "social", label: "Social", color: "bg-green-50 text-green-700 border-green-200 hover:bg-green-100" },
  ];

  return (
    <div className="flex flex-wrap gap-3">
      {items.map((item) => (
        <Link
          key={item.slug}
          href={`/categories/${item.slug}`}
          className={`inline-flex items-center px-4 py-2 rounded-lg text-sm font-medium border transition-colors ${item.color}`}
        >
          {item.label}
        </Link>
      ))}
    </div>
  );
}