"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Bookmark, Check, CheckCircle2, Share2 } from "lucide-react";
import SmoothImage from "@/components/SmoothImage";
import type { ArticleItem, TourItem } from "@/lib/data";
import { cn, formatVND } from "@/lib/utils";

interface ArticleDetailClientProps {
  article: ArticleItem;
  suggestedTour: TourItem;
  relatedArticles: ArticleItem[];
}

const STORAGE_KEY = "haiau_saved_articles";

export default function ArticleDetailClient({
  article,
  suggestedTour,
  relatedArticles,
}: ArticleDetailClientProps) {
  const [saved, setSaved] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const list = JSON.parse(raw) as string[];
        if (Array.isArray(list) && list.includes(article.slug)) {
          setSaved(true);
        }
      }
    } catch {
      // Ignore storage restrictions
    }
  }, [article.slug]);

  const handleToggleSave = () => {
    setSaved((prev) => {
      const next = !prev;
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        const existing = raw ? (JSON.parse(raw) as string[]) : [];
        const updated = next
          ? Array.from(new Set([...existing, article.slug]))
          : existing.filter((slug) => slug !== article.slug);
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // Ignore storage restrictions
      }
      return next;
    });
  };

  const handleShare = async () => {
    const url = typeof window !== "undefined" ? window.location.href : "";
    try {
      if (navigator.clipboard && url) {
        await navigator.clipboard.writeText(url);
      }
    } catch {
      // Fallback visual confirmation still applies
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  return (
    <>
      {/* ARTICLE HEADER (Full-width consistent with all other screens) */}
      <section className="bg-surface-light border-b border-outline pt-7 pb-8 lg:pt-10 lg:pb-10">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8 lg:px-12 flex flex-col gap-5">
          <nav
            aria-label="Đường dẫn"
            className="flex flex-wrap items-center gap-2 text-body-sm text-on-surface-muted"
          >
            <Link href="/" className="hover:text-ocean-blue transition-colors">
              Trang chủ
            </Link>
            <span aria-hidden="true">/</span>
            <Link
              href="/cam-nang"
              className="hover:text-ocean-blue transition-colors"
            >
              Cẩm nang du lịch
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-deep-navy font-medium">
              {article.shortBreadcrumb}
            </span>
          </nav>

          <header className="w-full flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-3 text-label-sm font-label">
              <span className="text-ocean-blue font-semibold uppercase tracking-wider">
                {article.categoryLabel}
              </span>
              <span aria-hidden="true" className="text-outline">
                •
              </span>
              <span className="text-on-surface-muted tabular-nums">
                Cập nhật {article.dateDisplay}
              </span>
            </div>

            <h1 className="w-full font-display text-display-xl-mobile md:text-headline-lg lg:text-display-xl text-deep-navy">
              {article.title}
            </h1>

            <p className="w-full font-body text-body-md lg:text-body-lg text-on-surface-muted">
              {article.excerpt}
            </p>
          </header>

          {/* Author & Reader Actions Row */}
          <div className="pt-3 border-t border-outline flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="relative w-11 h-11 rounded-full overflow-hidden shrink-0 bg-surface">
                <SmoothImage
                  src={article.authorAvatar}
                  alt={`Chân dung tác giả ${article.author}`}
                  fill
                  sizes="44px"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-title text-title-md text-deep-navy">
                  {article.author}
                </span>
                <span className="font-body text-body-sm text-on-surface-muted">
                  {article.authorRole}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handleToggleSave}
                aria-pressed={saved}
                className={cn(
                  "inline-flex items-center gap-1.5 px-4 py-2 rounded border font-label text-label-md transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ocean-blue",
                  saved
                    ? "border-ocean-blue bg-soft-aqua/70 text-deep-navy"
                    : "border-outline bg-surface text-deep-navy hover:border-ocean-blue"
                )}
              >
                <Bookmark
                  className={cn(
                    "w-[18px] h-[18px]",
                    saved && "fill-ocean-blue text-ocean-blue"
                  )}
                  aria-hidden="true"
                />
                <span>{saved ? "Đã lưu bài viết" : "Lưu bài viết"}</span>
              </button>

              <button
                type="button"
                onClick={handleShare}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded border border-outline bg-surface text-deep-navy font-label text-label-md hover:border-ocean-blue transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ocean-blue"
              >
                {copied ? (
                  <>
                    <Check
                      className="w-[18px] h-[18px] text-ocean-blue"
                      aria-hidden="true"
                    />
                    <span className="text-ocean-blue">Đã sao chép liên kết</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-[18px] h-[18px]" aria-hidden="true" />
                    <span>Chia sẻ</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* HERO EDITORIAL PHOTO */}
      <section className="bg-surface pt-8 lg:pt-10">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8 lg:px-12">
          <figure className="flex flex-col gap-2.5">
            <div className="relative rounded-md overflow-hidden aspect-[16/9] lg:aspect-[21/9] bg-surface-light">
              <SmoothImage
                src={article.image}
                alt={article.imageAlt}
                fill
                priority
                quality={85}
                sizes="(max-width: 1320px) 100vw, 1224px"
                className="object-cover"
              />
            </div>
            <figcaption className="font-body text-body-sm text-on-surface-muted">
              {article.heroCaption}
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ARTICLE BODY (8 COLS) + STICKY TOC & SUGGESTED TOUR (4 COLS) */}
      <section className="bg-surface py-10 lg:py-14">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* LEFT: EDITORIAL PROSE */}
          <article className="lg:col-span-8 flex flex-col gap-10 max-w-prose">
            <p className="font-body text-body-lg text-on-surface text-pretty">
              {article.intro}
            </p>

            {article.sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="flex flex-col gap-4 scroll-mt-24"
              >
                <h2 className="font-headline text-headline-md text-deep-navy text-balance">
                  {section.heading}
                </h2>

                {section.paragraphs?.map((paragraph, index) => (
                  <p
                    key={index}
                    className="font-body text-body-md text-on-surface text-pretty"
                  >
                    {paragraph}
                  </p>
                ))}

                {section.callout && (
                  <div className="bg-surface-light border-l-2 border-ocean-blue p-5 flex flex-col gap-1.5">
                    <span className="font-label text-label-lg text-deep-navy">
                      {section.callout.title}
                    </span>
                    <p className="font-body text-body-sm text-on-surface-muted text-pretty">
                      {section.callout.text}
                    </p>
                  </div>
                )}

                {section.listItems && section.listItems.length > 0 && (
                  <ol className="flex flex-col gap-5 divide-y divide-outline">
                    {section.listItems.map((item) => (
                      <li
                        key={item.title}
                        className="pt-4 first:pt-0 flex flex-col gap-1.5"
                      >
                        <h3 className="font-title text-title-md text-deep-navy">
                          {item.title}
                        </h3>
                        <p className="font-body text-body-md text-on-surface-muted text-pretty">
                          {item.text}
                        </p>
                      </li>
                    ))}
                  </ol>
                )}

                {section.figure && (
                  <figure className="pt-2 flex flex-col gap-2">
                    <div className="relative rounded-md overflow-hidden aspect-[16/10] bg-surface-light">
                      <SmoothImage
                        src={section.figure.src}
                        alt={section.figure.alt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 680px"
                        className="object-cover"
                      />
                    </div>
                    <figcaption className="font-body text-body-sm text-on-surface-muted">
                      {section.figure.caption}
                    </figcaption>
                  </figure>
                )}

                {section.checklist && section.checklist.length > 0 && (
                  <ul className="flex flex-col gap-2.5 text-body-md text-on-surface">
                    {section.checklist.map((point, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="w-5 h-5 text-ocean-blue shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </article>

          {/* RIGHT SIDEBAR: STICKY TABLE OF CONTENTS + SUGGESTED TOUR */}
          <aside className="lg:col-span-4 flex flex-col gap-8 lg:sticky lg:top-24">
            {article.sections.length > 1 && (
              <nav
                aria-label="Mục lục bài viết"
                className="flex flex-col gap-3 pb-6 border-b border-outline"
              >
                <h2 className="font-title text-title-md text-deep-navy">
                  Trong bài viết này
                </h2>
                <ul className="flex flex-col gap-2.5 text-body-sm border-l border-outline pl-4">
                  {article.sections.map((sec, idx) => (
                    <li key={sec.id}>
                      <a
                        href={`#${sec.id}`}
                        className={cn(
                          "transition-colors",
                          idx === 0
                            ? "text-ocean-blue font-medium hover:text-deep-navy"
                            : "text-on-surface-muted hover:text-ocean-blue"
                        )}
                      >
                        {sec.tocLabel}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            )}

            {/* Suggested Tour Bridge Card */}
            <div className="bg-surface-light rounded-md p-5 flex flex-col gap-4 border border-outline">
              <span className="text-label-sm font-label text-ocean-blue font-semibold uppercase tracking-wider">
                Hành trình gợi ý
              </span>
              <Link
                href={`/tour/${suggestedTour.slug}`}
                className="relative block rounded overflow-hidden aspect-[16/10] bg-surface"
              >
                <SmoothImage
                  src={suggestedTour.image}
                  alt={suggestedTour.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 380px"
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
              </Link>
              <div className="w-full flex flex-col gap-1.5">
                <p className="w-full text-body-sm text-on-surface-muted">
                  {suggestedTour.departureLabel} · {suggestedTour.durationFull} ·{" "}
                  {suggestedTour.dateDisplay}
                </p>
                <h3 className="w-full font-title text-title-lg text-deep-navy">
                  <Link
                    href={`/tour/${suggestedTour.slug}`}
                    className="hover:text-ocean-blue transition-colors"
                  >
                    {suggestedTour.title}
                  </Link>
                </h3>
              </div>
              <div className="pt-3 border-t border-outline flex flex-col gap-3">
                <div className="flex flex-col">
                  <span className="text-label-sm text-on-surface-muted">
                    Giá trọn gói
                  </span>
                  <span className="font-headline text-headline-md text-deep-navy tabular-nums">
                    {formatVND(suggestedTour.price)}
                  </span>
                </div>
                <Link
                  href={`/tour/${suggestedTour.slug}`}
                  className="w-full inline-flex items-center justify-center px-4 py-2.5 rounded bg-warm-coral text-on-warm-coral font-label text-label-lg hover:brightness-95 transition-[filter]"
                >
                  Xem chi tiết
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* RELATED ARTICLES */}
      {relatedArticles.length > 0 && (
        <section className="cv-section bg-surface-light border-t border-outline py-12 lg:py-16">
          <div className="max-w-[1320px] mx-auto px-5 md:px-8 lg:px-12 flex flex-col gap-8">
            <header className="w-full flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="flex flex-col gap-1.5">
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-navy text-balance">
                  Bài viết liên quan
                </h2>
                <p className="font-body text-body-md text-on-surface-muted text-pretty">
                  Tiếp tục khám phá kinh nghiệm chuẩn bị và gợi ý điểm đến từ
                  Hải Âu Travel.
                </p>
              </div>
              <Link
                href="/cam-nang"
                className="inline-flex items-center gap-1.5 font-label text-label-lg text-ocean-blue hover:text-deep-navy transition-colors shrink-0"
              >
                <span>Xem tất cả bài viết</span>
                <ArrowRight className="w-[18px] h-[18px]" aria-hidden="true" />
              </Link>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
              {relatedArticles.map((item) => (
                <article key={item.slug} className="group flex flex-col h-full">
                  <Link
                    href={`/cam-nang/${item.slug}`}
                    className="relative block rounded-md overflow-hidden aspect-[4/3] bg-surface"
                  >
                    <SmoothImage
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 390px"
                      className="object-cover group-hover:scale-[1.04] transition-transform duration-500"
                    />
                  </Link>
                  <div className="pt-4 flex flex-col flex-1 gap-2">
                    <span className="text-label-sm text-ocean-blue font-medium">
                      {item.categoryLabel}
                    </span>
                    <h3 className="font-title text-title-lg text-deep-navy text-balance">
                      <Link
                        href={`/cam-nang/${item.slug}`}
                        className="hover:text-ocean-blue transition-colors"
                      >
                        {item.title}
                      </Link>
                    </h3>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
