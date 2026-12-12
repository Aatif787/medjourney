import { Link } from "@tanstack/react-router";
import { Markdown } from "./Markdown";
import { Crumbs, HospitalCard, TreatmentCard } from "./Cards";
import { editorialImage } from "@/lib/editorial-images";

export type ArticleData = {
  title: string;
  excerpt?: string | null;
  content: string;
  featured_image?: string | null;
  featured_image_alt?: string | null;
  author_name?: string | null;
  published_at?: string | null;
  updated_at?: string | null;
  tags?: string[];
  category?: { name: string } | null;
};

/** Shared by the public blog page and the admin preview so preview matches the live page. */
export function ArticleView({
  post,
  treatments,
  hospitals,
  preview,
}: {
  post: ArticleData;
  treatments: any[];
  hospitals: any[];
  preview?: boolean;
}) {
  const image = editorialImage(post.featured_image);
  return (
    <article>
      <header className="border-b bg-surface">
        <div className="container-page max-w-3xl py-12 md:py-14" data-enter>
          {!preview && (
            <Crumbs
              items={[
                { label: "Home", to: "/" },
                { label: "Guides", to: "/blog" },
                { label: post.title },
              ]}
            />
          )}
          {post.category?.name && <p className="eyebrow mt-8">{post.category.name}</p>}
          <h1 className="h-display mt-3 !text-[clamp(2.1rem,1.5rem+2.2vw,3.25rem)]">
            {post.title || "Untitled"}
          </h1>
          {post.excerpt && <p className="lede mt-5">{post.excerpt}</p>}
          <p className="mt-6 text-sm text-muted-foreground">
            {post.author_name && <span>By {post.author_name}</span>}
            {post.author_name && post.published_at && <span aria-hidden> · </span>}
            {post.published_at && (
              <time dateTime={post.published_at}>
                {new Date(post.published_at).toLocaleDateString("en-GB", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </time>
            )}
          </p>
        </div>
      </header>
      <div className="container-page max-w-3xl py-12">
        {image && (
          <img
            src={image.url}
            alt={image.alt ?? post.featured_image_alt ?? ""}
            className="aspect-[16/9] w-full rounded-xl object-cover"
          />
        )}
        <div className={image ? "mt-10" : ""}>
          <Markdown>{post.content}</Markdown>
        </div>
        {post.tags && post.tags.length > 0 && (
          <ul className="mt-10 flex flex-wrap gap-2" aria-label="Tags">
            {post.tags.map((t) => (
              <li
                key={t}
                className="rounded-full bg-surface px-3 py-1 text-xs text-muted-foreground"
              >
                #{t}
              </li>
            ))}
          </ul>
        )}
        <p className="mt-10 rounded-lg bg-surface p-4 text-sm text-muted-foreground">
          This is general information. Please talk to a qualified doctor about your own
          circumstances.
        </p>
        {!preview && (
          <div className="mt-10 flex flex-col gap-4 rounded-xl border bg-card p-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-display text-lg font-semibold text-ink">
                Have a question about your case?
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                A coordinator replies within 2–4 business hours.
              </p>
            </div>
            <Link to="/contact" className="btn btn-primary shrink-0">
              Get a free quote
            </Link>
          </div>
        )}
      </div>
      {(treatments.length > 0 || hospitals.length > 0) && (
        <aside className="border-t bg-surface py-14" aria-labelledby="related-h">
          <div className="container-page max-w-5xl">
            <h2 id="related-h" className="h-card !text-2xl">
              Related
            </h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              {treatments.map((t) => (
                <TreatmentCard key={t.id} t={t} />
              ))}
              {hospitals.map((h) => (
                <HospitalCard key={h.id} h={h} />
              ))}
            </div>
          </div>
        </aside>
      )}
    </article>
  );
}
