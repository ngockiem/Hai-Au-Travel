import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleDetailClient from "@/components/ArticleDetailClient";
import { ARTICLES, TOURS, getArticleBySlug, getTourBySlug } from "@/lib/data";

export function generateStaticParams() {
  return ARTICLES.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) {
    return { title: "Không tìm thấy bài viết" };
  }

  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      title: `${article.title} | Hải Âu Travel`,
      description: article.excerpt,
      type: "article",
      images: [article.image],
    },
  };
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const suggestedTour = getTourBySlug(article.suggestedTourSlug) ?? TOURS[0];
  const relatedArticles = ARTICLES.filter((item) => item.slug !== article.slug).slice(
    0,
    3
  );

  return (
    <ArticleDetailClient
      article={article}
      suggestedTour={suggestedTour}
      relatedArticles={relatedArticles}
    />
  );
}
