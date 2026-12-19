import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { listPosts } from "@/lib/public-data.server";
import { PageHero, PostCard, EmptyState } from "@/components/site/Cards";
import { DirectoryPager } from "@/components/site/DirectoryControls";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Guides to Treatment Abroad | MedJourney",
  description:
    "Questions to ask, things to prepare, and information to read when considering treatment abroad.",
  openGraph: {
    title: "Guides to Treatment Abroad | MedJourney",
    description: "Reading for people considering treatment in another country.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
  alternates: {
    canonical: "/blog",
  },
};

function strParam(v: string | string[] | undefined, max: number) {
  return typeof v === "string" && v.trim() ? v.trim().slice(0, max) : undefined;
}

function pageParam(v: string | string[] | undefined) {
  if (typeof v !== "string") return undefined;
  const n = Number.parseInt(v, 10);
  return Number.isInteger(n) && n >= 1 && n <= 500 ? n : undefined;
}

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const category = strParam(sp.category, 120);
  const page = pageParam(sp.page);
  const data = await listPosts({ page, category });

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
              "rounded-full border px-4 py-1.5 text-sm",
              !category && "border-primary bg-primary text-primary-foreground",
            )}
          >
            All
          </Link>
          {data.categories.map((c) => (
            <Link
              key={c.id}
              href={`/blog?category=${encodeURIComponent(c.slug)}`}
              className={cn(
                "rounded-full border px-4 py-1.5 text-sm",
                category === c.slug && "border-primary bg-primary text-primary-foreground",
              )}
            >
              {c.name}
            </Link>
          ))}
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" data-stagger>
          {data.items.length ? (
            data.items.map((p) => <PostCard key={p.id} p={p} />)
          ) : (
            <EmptyState title="No articles published yet" />
          )}
        </div>
        <Suspense fallback={null}>
          <DirectoryPager page={data.page} total={data.total} pageSize={data.pageSize} />
        </Suspense>
      </div>
    </>
  );
}
