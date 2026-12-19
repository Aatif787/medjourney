import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPost } from "@/lib/public-data.server";
import { getRequestOrigin } from "@/lib/origin.server";
import { ArticleView } from "@/components/site/ArticleView";
import { editorialImage } from "@/lib/editorial-images";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const [data, origin] = await Promise.all([getPost(slug), getRequestOrigin()]);
  if (!data) {
    return {
      title: "Article unavailable | MedJourney",
      description: "This MedJourney article could not be found.",
      openGraph: {
        title: "Article unavailable | MedJourney",
        description: "This MedJourney article could not be found.",
        type: "article",
      },
      twitter: { card: "summary" },
      robots: { index: false },
    };
  }
  const { post: p } = data;
  const url = `${origin}/blog/${slug}`;
  const title = p.seo_title || `${p.title} | MedJourney`;
  const desc = p.seo_description || p.excerpt || "";
  const image = editorialImage(p.featured_image);
  const img = image?.url.startsWith("https://") ? image.url : null;

  return {
    title,
    description: desc,
    openGraph: {
      title,
      description: desc,
      type: "article",
      url,
      publishedTime: p.published_at ?? undefined,
      modifiedTime: p.updated_at ?? undefined,
      ...(img
        ? {
            images: [
              {
                url: img,
                alt: image?.alt ?? p.featured_image_alt ?? p.title,
              },
            ],
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: desc,
      ...(img ? { images: [img] } : {}),
    },
    alternates: {
      canonical: url,
    },
  };
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [data, origin] = await Promise.all([getPost(slug), getRequestOrigin()]);
  if (!data) notFound();

  const { post: p, treatments, hospitals } = data;
  const url = `${origin}/blog/${slug}`;
  const desc = p.seo_description || p.excerpt || "";
  const image = editorialImage(p.featured_image);
  const img = image?.url.startsWith("https://") ? image.url : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: p.title,
            description: desc,
            image: img ? [img] : undefined,
            datePublished: p.published_at,
            dateModified: p.updated_at,
            author: p.author_name ? { "@type": "Person", name: p.author_name } : undefined,
            mainEntityOfPage: { "@type": "WebPage", "@id": url },
            keywords: p.tags?.join(", ") || undefined,
          }).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: `${origin}/` },
              { "@type": "ListItem", position: 2, name: "Guides", item: `${origin}/blog` },
              { "@type": "ListItem", position: 3, name: p.title, item: url },
            ],
          }).replace(/</g, "\\u003c"),
        }}
      />
      <ArticleView post={p} treatments={treatments} hospitals={hospitals} />
    </>
  );
}
