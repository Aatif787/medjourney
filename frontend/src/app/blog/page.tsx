import Link from "@/components/ui/link";
import { listPosts } from "@/lib/api";
import { PageHero, PostCard, EmptyState } from "@/components/site/Cards";
import { cn } from "@/lib/utils";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Guides to Treatment Abroad | MedJourney",
  description:
    "Questions to ask, things to prepare, and information to read when considering treatment abroad.",
  openGraph: {
    title: "Guides to Treatment Abroad | MedJourney",
    description: "Reading for people considering treatment in another country.",
  },
};

export default async function BlogListPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; page?: string }>;
}) {
  const { category, page: pageStr } = await searchParams;
  const page = Math.max(1, parseInt(pageStr || "1", 10) || 1);

  const data = await listPosts({ category, page }).catch(() => ({
    items: [],
    total: 0,
    page: 1,
    pageSize: 9,
    categories: [],
  }));

  return (
    <>
      <PageHero eyebrow="The journal" title="Before you travel">
        Things to read, questions to ask, and details worth thinking through. For advice about your
        own health, speak with your doctor.
      </PageHero>
      <div className="container-page py-12">
        <div className="flex flex-wrap gap-2" role="list">
          <Link
            href="/blog"
            className={cn(
              "rounded-full border px-4 py-1.5 text-sm transition-colors",
              !category
                ? "border-primary bg-primary text-primary-foreground"
                : "bg-card hover:border-primary",
            )}
          >
            All
          </Link>
          {data.categories.map((c: any) => (
            <Link
              key={c.id}
              href={`/blog?category=${encodeURIComponent(c.slug)}`}
              className={cn(
                "rounded-full border px-4 py-1.5 text-sm transition-colors",
                category === c.slug
                  ? "border-primary bg-primary text-primary-foreground"
                  : "bg-card hover:border-primary",
              )}
            >
              {c.name}
            </Link>
          ))}
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" data-stagger>
          {data.items.length ? (
            data.items.map((p: any) => <PostCard key={p.id} p={p} />)
          ) : (
            <EmptyState title="No articles published yet" />
          )}
        </div>
      </div>
    </>
  );
}
