import { notFound } from "next/navigation";
import { getPost } from "@/lib/api";
import { ArticleView } from "@/components/site/ArticleView";
import { editorialImage } from "@/lib/editorial-images";
import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const data = await getPost(slug).catch(() => null);
  const p = data?.post;

  if (!p) {
    return {
      title: "Article unavailable | MedJourney",
    };
  }

  const title = p.seo_title || `${p.title} | MedJourney`;
  const desc = p.seo_description || p.excerpt || "";
  const image = editorialImage(p.featured_image);
  const img = image?.url?.startsWith("https://") ? image.url : null;

  return {
    title,
    description: desc,
    openGraph: {
      title,
      description: desc,
      type: "article",
      images: img ? [{ url: img, alt: image?.alt ?? p.featured_image_alt ?? p.title }] : [],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: desc,
      images: img ? [img] : [],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = await getPost(slug).catch(() => null);

  if (!data || !data.post) {
    notFound();
  }

  const { post, treatments = [], hospitals = [] } = data;

  return <ArticleView post={post} treatments={treatments} hospitals={hospitals} />;
}
