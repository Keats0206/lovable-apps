import { apps, categories, getFeaturedApps } from "@/lib/data";
import { AppCard, CategoryNav } from "@/components/AppCard";
import Link from "next/link";

export default function HomePage() {
  const featured = getFeaturedApps();
  const hasFeatured = featured.length > 0;

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-brand-50 via-white to-blue-50 border-b border-gray-200">
        <div className="container-page py-20 text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 tracking-tight mb-6">
            Lovable Apps Directory
          </h1>
          <p className="text-lg sm:text-xl text-gray-500 max-w-2xl mx-auto mb-8">
            Discover the best apps built with Lovable. Browse our curated directory
            of AI assistants, productivity tools, social platforms, and more — all
            created with the AI-powered Lovable app builder.
          </p>
          <CategoryNav />
        </div>
      </section>

      {/* Featured */}
      {hasFeatured && (
        <section className="container-page py-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">
            Featured Apps
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map((app) => (
              <AppCard key={app.slug} app={app} />
            ))}
          </div>
        </section>
      )}

      {/* All Categories */}
      <section className="bg-white border-t border-gray-100">
        <div className="container-page py-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">
            Browse by Category
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {categories.map((cat) => {
              const count = apps.filter((a) => a.category === cat.slug).length;
              return (
                <Link
                  key={cat.slug}
                  href={`/categories/${cat.slug}`}
                  className="group rounded-xl border border-gray-200 p-8 hover:border-brand-300 hover:shadow-md transition-all"
                >
                  <h3 className="text-xl font-semibold text-gray-900 group-hover:text-brand-600 transition-colors mb-2">
                    {cat.name}
                  </h3>
                  <p className="text-sm text-gray-500 mb-4 line-clamp-2">
                    {cat.description}
                  </p>
                  <span className="text-sm font-medium text-brand-600">
                    {count} app{count !== 1 ? "s" : ""} →
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* All Apps */}
      <section className="container-page py-16">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">
          All Apps ({apps.length})
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {apps.map((app) => (
            <AppCard key={app.slug} app={app} />
          ))}
        </div>
      </section>
    </div>
  );
}