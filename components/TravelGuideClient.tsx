"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, BookOpen, ChevronDown, Search, X } from "lucide-react";
import SmoothImage from "@/components/SmoothImage";
import { ARTICLES, type ArticleItem } from "@/lib/data";
import { cn, normalizeVietnamese } from "@/lib/utils";

type CategoryTab = "all" | ArticleItem["category"];

const CATEGORY_TABS: { key: CategoryTab; label: string }[] = [
  { key: "all", label: "Tất cả bài viết" },
  { key: "experience", label: "Kinh nghiệm đi tour" },
  { key: "destination", label: "Điểm đến" },
  { key: "cuisine", label: "Ẩm thực địa phương" },
  { key: "itinerary", label: "Lịch trình gợi ý" },
];

export default function TravelGuideClient() {
  const [activeCategory, setActiveCategory] = useState<CategoryTab>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [showExtra, setShowExtra] = useState(false);

  const featuredArticle = ARTICLES[0];
  const gridArticles = useMemo(() => ARTICLES.slice(1), []);

  const normalizedQuery = normalizeVietnamese(searchQuery);
  const isFiltering = activeCategory !== "all" || normalizedQuery.length > 0;

  const featuredMatches = useMemo(() => {
    const matchCategory =
      activeCategory === "all" || featuredArticle.category === activeCategory;
    const matchSearch =
      !normalizedQuery ||
      normalizeVietnamese(
        `${featuredArticle.title} ${featuredArticle.excerpt} ${featuredArticle.searchKeywords}`
      ).includes(normalizedQuery);
    return matchCategory && matchSearch;
  }, [activeCategory, featuredArticle, normalizedQuery]);

  const filteredGridArticles = useMemo(() => {
    return gridArticles.filter((article) => {
      const matchCategory =
        activeCategory === "all" || article.category === activeCategory;
      const matchSearch =
        !normalizedQuery ||
        normalizeVietnamese(
          `${article.title} ${article.excerpt} ${article.searchKeywords}`
        ).includes(normalizedQuery);
      return matchCategory && matchSearch;
    });
  }, [activeCategory, gridArticles, normalizedQuery]);

  const visibleGridArticles = useMemo(() => {
    if (isFiltering || showExtra) {
      return filteredGridArticles;
    }
    return filteredGridArticles.filter((article) => !article.isExtra);
  }, [filteredGridArticles, isFiltering, showExtra]);

  const totalMatchingCount =
    (featuredMatches ? 1 : 0) + filteredGridArticles.length;
  const visibleCount = (featuredMatches ? 1 : 0) + visibleGridArticles.length;
  const hasMoreToShow =
    !isFiltering && !showExtra && filteredGridArticles.some((a) => a.isExtra);

  const handleReset = () => {
    setActiveCategory("all");
    setSearchQuery("");
    setShowExtra(false);
  };

  return (
    <>
      {/* PAGE INTRODUCTION */}
      <section className="bg-surface-light border-b border-outline pt-7 pb-8 lg:pt-10 lg:pb-10">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8 lg:px-12 flex flex-col gap-6">
          <nav
            aria-label="Đường dẫn"
            className="flex items-center gap-2 text-body-sm text-on-surface-muted"
          >
            <Link href="/" className="hover:text-ocean-blue transition-colors">
              Trang chủ
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-deep-navy font-medium">Cẩm nang du lịch</span>
          </nav>

          <header className="w-full flex flex-col gap-2.5">
            <h1 className="w-full font-display text-display-xl-mobile md:text-headline-lg lg:text-display-xl text-deep-navy">
              Cẩm nang &amp; Cảm hứng du lịch
            </h1>
            <p className="w-full font-body text-body-md lg:text-body-lg text-on-surface-muted">
              Kinh nghiệm thực tế, lịch trình theo mùa và ẩm thực bản địa từ
              hướng dẫn viên Hải Âu.
            </p>
          </header>

          {/* Category Tabs + Compact Search */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pt-2 border-t border-outline">
            <div
              role="tablist"
              aria-label="Chủ đề bài viết"
              className="flex flex-wrap items-center gap-x-6 gap-y-2"
            >
              {CATEGORY_TABS.map((tab) => {
                const isActive = activeCategory === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(tab.key)}
                    className={cn(
                      "py-2 text-label-md font-label border-b-2 transition-colors cursor-pointer",
                      isActive
                        ? "text-deep-navy font-semibold border-deep-navy"
                        : "text-on-surface-muted hover:text-deep-navy border-transparent"
                    )}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="w-full lg:w-72 bg-surface border border-outline rounded-md px-3 py-1.5 flex items-center gap-2 focus-within:border-ocean-blue transition-colors">
              <Search
                className="w-[18px] h-[18px] text-ocean-blue shrink-0"
                aria-hidden="true"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm bài viết, điểm đến..."
                aria-label="Tìm kiếm bài viết cẩm nang"
                className="w-full border-0 p-0 text-body-sm text-on-surface placeholder:text-on-surface-muted/75 focus:outline-none focus:ring-0 bg-transparent"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Xóa từ khóa tìm kiếm"
                  className="text-on-surface-muted hover:text-deep-navy cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED EDITORIAL STORY + ARTICLE GRID */}
      <section className="bg-surface py-10 lg:py-14">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8 lg:px-12 flex flex-col gap-12">
          {totalMatchingCount === 0 ? (
            <div className="bg-surface-light rounded-md p-10 text-center flex flex-col items-center gap-3">
              <BookOpen
                className="w-9 h-9 text-ocean-blue"
                aria-hidden="true"
              />
              <h3 className="font-title text-title-lg text-deep-navy">
                Chưa có bài viết phù hợp
              </h3>
              <p className="font-body text-body-sm text-on-surface-muted max-w-md">
                Hãy thử tìm với từ khóa khác hoặc quay lại danh sách tất cả bài
                viết.
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="mt-2 px-5 py-2.5 rounded bg-warm-coral text-on-warm-coral font-label text-label-lg hover:brightness-95 transition-all cursor-pointer"
              >
                Xem tất cả bài viết
              </button>
            </div>
          ) : (
            <>
              {/* FEATURED STORY (55% Photo / 45% Story) */}
              {featuredMatches && (
                <article className="group flex flex-col lg:flex-row gap-6 lg:gap-10 pb-10 border-b border-outline items-stretch">
                  <Link
                    href={`/cam-nang/${featuredArticle.slug}`}
                    className="lg:w-[55%] shrink-0 relative block rounded-md overflow-hidden aspect-[16/10] lg:aspect-[16/11] bg-surface-light"
                  >
                    <SmoothImage
                      src={featuredArticle.image}
                      alt={featuredArticle.imageAlt}
                      fill
                      priority
                      quality={85}
                      sizes="(max-width: 1024px) 100vw, 670px"
                      className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  </Link>

                  <div className="lg:w-[45%] flex flex-col justify-between gap-5 py-1">
                    <div className="flex flex-col gap-3">
                      <div className="flex items-center gap-3 text-label-sm font-label">
                        <span className="text-ocean-blue font-semibold uppercase tracking-wider">
                          Bài viết nổi bật
                        </span>
                        <span aria-hidden="true" className="text-outline">
                          •
                        </span>
                        <span className="text-on-surface-muted">
                          {featuredArticle.categoryLabel}
                        </span>
                      </div>

                      <h2 className="font-headline text-headline-lg-mobile md:text-headline-md lg:text-headline-lg text-deep-navy">
                        <Link
                          href={`/cam-nang/${featuredArticle.slug}`}
                          className="hover:text-ocean-blue transition-colors"
                        >
                          {featuredArticle.title}
                        </Link>
                      </h2>

                      <p className="font-body text-body-md text-on-surface-muted">
                        {featuredArticle.excerpt}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-outline flex flex-wrap items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <div className="relative w-10 h-10 rounded-full overflow-hidden shrink-0 bg-surface-light">
                          <SmoothImage
                            src={featuredArticle.authorAvatar}
                            alt={`Chân dung tác giả ${featuredArticle.author}`}
                            fill
                            sizes="40px"
                            className="object-cover"
                          />
                        </div>
                        <div className="flex flex-col">
                          <span className="font-label text-label-md text-deep-navy">
                            {featuredArticle.author}
                          </span>
                          <span className="text-label-sm text-on-surface-muted tabular-nums">
                            {featuredArticle.dateDisplay}
                          </span>
                        </div>
                      </div>

                      <Link
                        href={`/tour?q=${encodeURIComponent(
                          featuredArticle.ctaQuery ?? "Nhật Bản"
                        )}`}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-deep-navy text-on-deep-navy font-label text-label-lg hover:bg-ocean-blue hover:-translate-y-0.5 transition-[transform,background-color] duration-150"
                      >
                        <span>
                          {featuredArticle.ctaLabel ?? "Khám phá tour Nhật Bản"}
                        </span>
                        <ArrowRight className="w-[18px] h-[18px]" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              )}

              {/* EDITORIAL ARTICLES GRID */}
              {visibleGridArticles.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-x-8 gap-y-11 items-stretch">
                  {visibleGridArticles.map((article, idx) => (
                    <motion.article
                      key={article.slug}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.3,
                        delay: Math.min(idx * 0.04, 0.2),
                      }}
                      className="group flex flex-col h-full"
                    >
                      <Link
                        href={`/cam-nang/${article.slug}`}
                        className="relative block rounded-md overflow-hidden aspect-[4/3] bg-surface-light"
                      >
                        <SmoothImage
                          src={article.image}
                          alt={article.imageAlt}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 48vw, 390px"
                          className="object-cover group-hover:scale-[1.04] transition-transform duration-500"
                        />
                      </Link>

                      <div className="pt-4 flex flex-col flex-1 gap-2.5">
                        <div className="flex items-center gap-2.5 text-label-sm text-ocean-blue font-medium">
                          <span>{article.categoryLabel}</span>
                        </div>

                        <h3 className="font-title text-title-lg text-deep-navy text-balance">
                          <Link
                            href={`/cam-nang/${article.slug}`}
                            className="hover:text-ocean-blue transition-colors"
                          >
                            {article.title}
                          </Link>
                        </h3>

                        <p className="font-body text-body-sm text-on-surface-muted text-pretty">
                          {article.excerpt}
                        </p>

                        <div className="mt-auto pt-3 border-t border-outline flex items-center justify-between text-label-sm text-on-surface-muted">
                          <div className="flex items-center gap-2">
                            <div className="relative w-6 h-6 rounded-full overflow-hidden shrink-0 bg-surface-light">
                              <SmoothImage
                                src={article.authorAvatar}
                                alt={`Tác giả ${article.author}`}
                                fill
                                sizes="24px"
                                className="object-cover"
                              />
                            </div>
                            <span className="text-deep-navy font-medium">
                              {article.author}
                            </span>
                          </div>
                          <span className="tabular-nums">
                            {article.dateDisplay}
                          </span>
                        </div>
                      </div>
                    </motion.article>
                  ))}
                </div>
              )}

              {/* Load More Row */}
              <div className="pt-4 border-t border-outline flex flex-col sm:flex-row items-center justify-between gap-4">
                <span className="text-body-sm text-on-surface-muted tabular-nums">
                  Đang hiển thị {visibleCount} trên {totalMatchingCount} bài viết
                </span>

                {hasMoreToShow && (
                  <button
                    type="button"
                    onClick={() => setShowExtra(true)}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded border border-deep-navy text-deep-navy font-label text-label-lg hover:bg-deep-navy hover:text-on-deep-navy transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ocean-blue"
                  >
                    <span>Xem thêm bài viết</span>
                    <ChevronDown className="w-[18px] h-[18px]" aria-hidden="true" />
                  </button>
                )}
              </div>
            </>
          )}
        </div>
      </section>

      {/* SUBTLE EDITORIAL BRIDGE TO TOUR DISCOVERY */}
      <section className="bg-surface-light border-t border-outline py-12 lg:py-16">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8 lg:px-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="max-w-2xl flex flex-col gap-2">
            <h2 className="font-headline text-headline-md text-deep-navy text-balance">
              Sẵn sàng biến cảm hứng thành chuyến đi thực tế?
            </h2>
            <p className="font-body text-body-md text-on-surface-muted text-pretty">
              Xem các hành trình chọn lọc với lịch khởi hành cố định hàng tuần và
              tư vấn lịch trình riêng theo nhu cầu gia đình bạn.
            </p>
          </div>
          <Link
            href="/tour"
            className="shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-md bg-warm-coral text-on-warm-coral font-label text-label-lg hover:brightness-95 hover:-translate-y-0.5 transition-[transform,filter] duration-150"
          >
            <span>Khám phá danh sách tour</span>
            <ArrowRight className="w-[18px] h-[18px]" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
