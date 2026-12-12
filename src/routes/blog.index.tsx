import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { z } from "zod";
import { listPosts } from "@/lib/public.functions";
import { safeLoad } from "@/lib/safe-load";
import {
  PageHero,
  PostCard,
  EmptyState,
  Pager,
  StartBand,
  DataNotice,
} from "@/components/site/Cards";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/blog/")({
  validateSearch: z.object({
    page: z.number().int().min(1).optional(),
    category: z.string().max(120).optional(),
  }),
  loaderDeps: ({ search }) => search,
  loader: ({ deps }) =>
    safeLoad(
      () => listPosts({ data: deps }),
      { items: [], total: 0, page: deps.page ?? 1, pageSize: 9, categories: [] },
      "blog",
    ),
  head: () => ({
    meta: [
      { title: "Guides to Treatment Abroad | MedJourney" },
      {
        name: "description",
        content:
          "Questions to ask, things to prepare, and information to read when considering treatment abroad.",
      },
      { property: "og:title", content: "Guides to Treatment Abroad | MedJourney" },
      {
        property: "og:description",
        content: "Reading for people considering treatment in another country.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/blog" }],
  }),
  component: BlogPage,
});

function BlogPage() {
  const data = Route.useLoaderData();
  const s = Route.useSearch();
  const navigate = useNavigate({ from: "/blog/" });
  const chip = (active: boolean) =>
    cn(
      "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
      active ? "border-ink bg-ink text-white" : "bg-card text-ink hover:border-ink",
    );
  return (
    <>
      <PageHero
        eyebrow="Patient guides"
        title="Read before you travel"
        crumbs={[{ label: "Home", to: "/" }, { label: "Guides" }]}
      >
        Things to read, questions to ask and details worth thinking through. For advice about your
        own health, speak with your doctor.
      </PageHero>
      {data.unavailable && <DataNotice />}
      <section className="container-page py-12">
        <nav aria-label="Guide categories" className="flex flex-wrap gap-2">
          <Link to="/blog" search={{}} className={chip(!s.category)}>
            All guides
          </Link>
          {data.categories.map((c) => (
            <Link
              key={c.id}
              to="/blog"
              search={{ category: c.slug }}
              className={chip(s.category === c.slug)}
            >
              {c.name}
            </Link>
          ))}
        </nav>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {data.items.length ? (
            data.items.map((p) => <PostCard key={p.id} p={p} />)
          ) : (
            <EmptyState title="No guides published here yet" />
          )}
        </div>
        <Pager
          page={data.page}
          total={data.total}
          pageSize={data.pageSize}
          onPage={(p) => navigate({ search: { ...s, page: p } })}
        />
      </section>
      <StartBand />
    </>
  );
}
