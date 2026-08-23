import { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getAppsByCategory,
  getCategoryInfo,
  getAllCategorySlugs,
  categories,
} from "@/lib/data";
import { AppCard } from "@/components/AppCard";
import Link from "next/link";

interface Props {
  params: { slug: string };
}

export function generateStaticParams() {
  return getAllCategorySlugs().map((slug) => ({ slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const category = getCategoryInfo(params.slug);
  if (!category) return { title: "Category Not Found" };

  return {
    title: category.seoTitle,
    description: category.seoDescription,
    keywords: category.keywords,
    alternates: {
      canonical: `/categories/${category.slug}`,
    },
    openGraph: {
      title: category.seoTitle,
      description: category.seoDescription,
      type: "website",
    },
    other: {
      "article:section": category.name,
    },
  };
}

export default function CategoryPage({ params }: Props) {
  const category = getCategoryInfo(params.slug);
  if (!category) notFound();

  const apps = getAppsByCategory(params.slug);
  const otherCategories = categories.filter((c) => c.slug !== params.slug);

  return (
    <div>
      {/* Breadcrumbs */}
      <div className="bg-white border-b border-gray-100">
        <div className="container-page py-3">
          <nav className="flex items-center gap-2 text-sm text-gray-400">
            <Link href="/" className="hover:text-brand-600 transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-gray-600 font-medium">{category.name}</span>
          </nav>
        </div>
      </div>

      {/* Category Header */}
      <section className="bg-gradient-to-br from-brand-50 via-white to-blue-50 border-b border-gray-200">
        <div className="container-page py-16">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight mb-4">
            {category.name} Apps built with Lovable
          </h1>
          <p className="text-lg text-gray-500 max-w-3xl mb-6">
            {category.description}
          </p>
          <p className="text-sm text-gray-400 max-w-3xl">
            <strong className="text-gray-500">Long-tail keywords:</strong>{" "}
            {category.keywords.join(" · ")}
          </p>
        </div>
      </section>

      {/* SEO Content Block */}
      <section className="bg-white border-b border-gray-100">
        <div className="container-page py-12">
          <div className="prose prose-gray max-w-4xl">
            <h2 className="text-xl font-bold text-gray-900 mb-3">
              Best Lovable Apps for {category.name}
            </h2>
            <p className="text-gray-500 leading-relaxed mb-4">
              Looking for the best {category.name.toLowerCase()} apps built with
              Lovable? You&apos;ve come to the right place. Our directory
              curates the top {category.name.toLowerCase()} applications created
              using the Lovable AI-powered app builder. Each app in this
              category has been hand-picked for quality, usability, and
              innovation.
            </p>
            <p className="text-gray-500 leading-relaxed mb-4">
              Lovable makes it easy to build stunning, full-stack applications
              without writing code. The {category.name.toLowerCase()} apps
              featured here showcase what&apos;s possible — from simple tools to
              complex platforms, all built with Lovable&apos;s intuitive
              interface and AI-driven development workflow.
            </p>
            <h3 className="text-lg font-semibold text-gray-900 mt-6 mb-3">
              Why Choose {category.name} Apps Built with Lovable?
            </h3>
            <ul className="list-disc pl-5 text-gray-500 space-y-2">
              <li>
                <strong>Rapid development</strong> — Lovable apps go from idea
                to launch in days, not months
              </li>
              <li>
                <strong>Modern design</strong> — Every app ships with
                responsive, polished UI out of the box
              </li>
              <li>
                <strong>Full-stack capabilities</strong> — Authentication,
                databases, APIs, and hosting all handled seamlessly
              </li>
              <li>
                <strong>AI-powered features</strong> — Integrate AI directly
                into your {category.name.toLowerCase()} apps with Lovable
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Apps Grid */}
      <section className="container-page py-16">
        <div className="flex items-baseline justify-between mb-8">
          <h2 className="text-2xl font-bold text-gray-900">
            {apps.length} {category.name} App{apps.length !== 1 ? "s" : ""}
          </h2>
          <span className="text-sm text-gray-400">
            Discover the best Lovable apps for {category.name.toLowerCase()}
          </span>
        </div>

        {apps.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {apps.map((app) => (
              <AppCard key={app.slug} app={app} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-gray-50 rounded-xl border border-gray-200">
            <p className="text-gray-500">
              No apps found in this category yet. Check back soon!
            </p>
          </div>
        )}
      </section>

      {/* Related Categories */}
      <section className="bg-gray-50 border-t border-gray-200">
        <div className="container-page py-16">
          <h2 className="text-xl font-bold text-gray-900 mb-6">
            Explore Other Categories
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {otherCategories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/categories/${cat.slug}`}
                className="group bg-white rounded-xl border border-gray-200 p-6 hover:border-brand-300 hover:shadow-md transition-all"
              >
                <h3 className="text-lg font-semibold text-gray-900 group-hover:text-brand-600 transition-colors mb-2">
                  {cat.name} Apps →
                </h3>
                <p className="text-sm text-gray-500">{cat.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: category.seoTitle,
            description: category.seoDescription,
            url: `https://lovable-apps.vercel.app/categories/${category.slug}`,
            mainEntity: {
              "@type": "ItemList",
              itemListElement: apps.map((app, i) => ({
                "@type": "ListItem",
                position: i + 1,
                item: {
                  "@type": "SoftwareApplication",
                  name: app.name,
                  description: app.description,
                  applicationCategory: category.name,
                  url: app.url,
                },
              })),
            },
          }),
        }}
      />
    </div>
  );
}