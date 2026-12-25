import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import BlogCard from "@/components/blog/BlogCard";
import JsonLd from "@/components/seo/JsonLd";
import {
  countPublishedPosts,
  getAllCategories,
  getAllPosts,
  getAllTags,
  searchPublishedPosts,
} from "@/lib/blog";
import { highlightPhrase } from "@/components/ui/Highlight";
import { Container } from "@/components/ui";
import {
  buildPageMetadata,
  collectionPageJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Web Design, Development & Growth Blog | Techlyser",
  description:
    "Practical web design, WordPress, Next.js, React, SEO, and growth insights from Techlyser — India's web development agency.",
  path: "/blog",
  keywords: [
    "web development blog India",
    "WordPress tips",
    "Next.js SEO",
    "web design blog",
    "Techlyser blog",
  ],
});

export const revalidate = 3600;

function formatDate(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date);
}

type BlogIndexProps = {
  searchParams: Promise<{ q?: string; page?: string }>;
};

const PAGE_SIZE = 24;

export default async function BlogIndexPage({ searchParams }: BlogIndexProps) {
  const { q, page: pageRaw } = await searchParams;
  const query = (q || "").trim();
  const page = Math.max(1, Number.parseInt(pageRaw || "1", 10) || 1);
  const skip = (page - 1) * PAGE_SIZE;

  let posts: Awaited<ReturnType<typeof getAllPosts>> = [];
  let total = 0;
  let categories: Awaited<ReturnType<typeof getAllCategories>> = [];
  let tags: Awaited<ReturnType<typeof getAllTags>> = [];
  let articlesUnavailable = false;

  const [postsResult, categoriesResult, tagsResult] = await Promise.allSettled([
    query
      ? searchPublishedPosts(query, { take: PAGE_SIZE, skip })
      : Promise.all([
          countPublishedPosts(),
          getAllPosts({ take: PAGE_SIZE, skip }),
        ]).then(([count, list]) => ({ posts: list, total: count })),
    getAllCategories(),
    getAllTags(),
  ]);

  if (postsResult.status === "fulfilled") {
    posts = postsResult.value.posts;
    total = postsResult.value.total;
  } else {
    posts = [];
    total = 0;
    articlesUnavailable = true;
  }

  categories =
    categoriesResult.status === "fulfilled" ? categoriesResult.value : [];
  tags = tagsResult.status === "fulfilled" ? tagsResult.value : [];

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const qs = (p: number) => {
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    if (p > 1) params.set("page", String(p));
    const s = params.toString();
    return s ? `/blog?${s}` : "/blog";
  };

  return (
    <div className="bg-surface-dark min-h-screen">
      <JsonLd
        data={collectionPageJsonLd({
          name: "Techlyser Blog",
          description:
            "Web design, development, and growth insights from Techlyser Web Solutions.",
          path: "/blog",
        })}
      />
      <Navbar />
      <main className="bg-white py-16">
        <Container>
          <header className="mb-10">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
              Blog
            </p>
            <h1 className="mt-4 text-balance text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
              {highlightPhrase(
                "Web design, development & growth insights",
                "growth insights",
              )}
            </h1>
            <p className="mt-4 max-w-2xl text-slate-600">
              Guides on WordPress, Next.js, React, performance, SEO, and growth
              for brands across India.
            </p>
            <form action="/blog" method="get" className="mt-6 max-w-md">
              <label htmlFor="blog-search" className="sr-only">
                Search articles
              </label>
              <div className="flex gap-2">
                <input
                  id="blog-search"
                  name="q"
                  defaultValue={q || ""}
                  placeholder="Search WordPress, Next.js, React, SEO…"
                  className="w-full rounded-[5px] border border-slate-200 px-4 py-2.5 text-sm text-slate-900 outline-none ring-primary focus:ring-2"
                />
                <button
                  type="submit"
                  className="btn-brand rounded-[5px] px-4 py-2.5 text-sm"
                >
                  Search
                </button>
              </div>
            </form>
            {query ? (
              <p className="mt-3 text-sm text-slate-500">
                Showing {posts.length} of {total} result
                {total === 1 ? "" : "s"} for “{q}”.{" "}
                <Link href="/blog" className="text-primary hover:underline">
                  Clear
                </Link>
              </p>
            ) : null}
          </header>

          {articlesUnavailable ? (
            <p className="mb-8 rounded-[5px] border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700">
              Published articles are temporarily unavailable. Please try again
              in a minute.
            </p>
          ) : null}

          {categories.length > 0 ? (
            <nav
              aria-label="Blog categories"
              className="mb-8 flex flex-wrap gap-2"
            >
              {categories.map((category) => (
                <Link
                  key={category.slug}
                  href={`/category/${category.slug}`}
                  className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-medium text-slate-700 transition hover:border-primary/40 hover:text-primary"
                >
                  {category.name} ({category.count})
                </Link>
              ))}
            </nav>
          ) : null}

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {posts.map((post) => (
              <BlogCard
                key={post.slug}
                post={post}
                formattedDate={formatDate(post.date)}
              />
            ))}
          </div>

          {totalPages > 1 ? (
            <nav
              aria-label="Blog pagination"
              className="mt-10 flex items-center justify-center gap-4 text-sm"
            >
              {page > 1 ? (
                <Link
                  href={qs(page - 1)}
                  className="font-medium text-primary hover:underline"
                >
                  ← Previous
                </Link>
              ) : (
                <span className="text-slate-300">← Previous</span>
              )}
              <span className="text-slate-600">
                Page {page} of {totalPages}
              </span>
              {page < totalPages ? (
                <Link
                  href={qs(page + 1)}
                  className="font-medium text-primary hover:underline"
                >
                  Next →
                </Link>
              ) : (
                <span className="text-slate-300">Next →</span>
              )}
            </nav>
          ) : null}

          {tags.length > 0 ? (
            <section className="mt-14 border-t border-slate-200 pt-8">
              <h2 className="text-lg font-semibold text-slate-900">
                Popular tags
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {tags.slice(0, 24).map((tag) => (
                  <Link
                    key={tag.slug}
                    href={`/tag/${tag.slug}`}
                    className="rounded-full border border-slate-200 px-3 py-1 text-xs font-medium text-slate-600 hover:text-primary"
                  >
                    #{tag.name}
                  </Link>
                ))}
              </div>
            </section>
          ) : null}
        </Container>
      </main>
    </div>
  );
}
