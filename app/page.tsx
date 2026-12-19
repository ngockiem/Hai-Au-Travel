import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  Headphones,
  Map,
  ReceiptText,
} from "lucide-react";
import SmoothImage from "@/components/SmoothImage";
import HeroSearchForm from "@/components/HeroSearchForm";
import {
  DESTINATIONS,
  HOME_BLOG_FEATURED,
  HOME_BLOG_SECONDARY,
  HOME_REVIEWS,
  TOURS,
} from "@/lib/data";
import { cn, formatVND } from "@/lib/utils";

const FEATURED_HOME_TOURS = [
  TOURS[0], // Đà Nẵng – Hội An – Bà Nà Hills
  TOURS[1], // Phú Quốc – Nam Đảo & Cáp treo Hòn Thơm
  TOURS[3], // Tokyo – Núi Phú Sĩ – Kyoto – Osaka
];

const WHY_CHOOSE_ITEMS = [
  {
    icon: Map,
    title: "Lịch trình thiết kế chuyên nghiệp",
    desc: "Nhịp độ tham quan và nghỉ dưỡng cân đối, phù hợp cả gia đình có trẻ nhỏ và người lớn tuổi.",
  },
  {
    icon: ReceiptText,
    title: "Chi phí minh bạch",
    desc: "Báo giá trọn gói rõ ràng ngay từ đầu, cam kết không phát sinh phụ phí ẩn.",
  },
  {
    icon: Headphones,
    title: "Hỗ trợ khách hàng tận tâm",
    desc: "Đội ngũ tư vấn và điều hành viên đồng hành 24/7 trước, trong và sau chuyến đi.",
  },
  {
    icon: BadgeCheck,
    title: "Đối tác dịch vụ uy tín",
    desc: "Hợp tác trực tiếp cùng các hãng bay, khách sạn 4–5 sao và nhà hàng địa phương chọn lọc.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* 1. HERO SECTION */}
      <section className="relative z-20 min-h-[640px] lg:min-h-[740px] flex flex-col justify-end bg-deep-navy">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <SmoothImage
            src="/images/hero_vietnam_bay_3x.webp"
            alt="Vịnh biển Việt Nam với đảo đá vôi hùng vĩ và làn nước xanh ngọc dưới ánh nắng chiều"
            fill
            priority
            quality={85}
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-deep-navy/55 via-deep-navy/65 to-deep-navy/90" />
        </div>

        <div className="relative z-10 w-full max-w-[1320px] mx-auto px-5 md:px-8 lg:px-12 pt-20 pb-10 lg:pb-14 flex flex-col gap-8 lg:gap-10">
          <div className="w-full flex flex-col gap-4">
            <h1 className="w-full font-display text-display-xl-mobile md:text-display-xl text-on-deep-navy">
              Hành trình của bạn bắt đầu từ đây
            </h1>
            <p className="w-full font-body text-body-md md:text-body-lg text-on-deep-navy">
              Lịch trình chọn lọc cho gia đình và nhóm bạn — khởi hành thuận tiện, giá minh bạch.
            </p>
            <div className="pt-1">
              <Link
                href="/tour"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-warm-coral text-on-warm-coral font-label text-label-lg hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-surface transition-opacity"
              >
                <span>Khám phá hành trình</span>
                <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <HeroSearchForm />
        </div>
      </section>

      {/* 2. DESTINATION SECTION (Asymmetric Editorial Grid) */}
      <section id="diem-den" className="bg-surface py-14 lg:py-20">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8 lg:px-12 flex flex-col gap-10">
          <header className="w-full flex flex-col gap-2">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-navy text-balance">
              Điểm đến đang chờ bạn khám phá
            </h2>
            <p className="font-body text-body-md text-on-surface-muted text-pretty">
              Từ bờ biển miền Trung đầy nắng đến những thành phố rực rỡ sắc màu châu Á.
            </p>
          </header>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-5">
            {DESTINATIONS.map((dest) => (
              <Link
                key={dest.id}
                href={`/tour?q=${encodeURIComponent(dest.query)}`}
                className={cn(
                  "group relative block overflow-hidden rounded-lg bg-deep-navy",
                  dest.gridClass,
                  dest.heightClass
                )}
              >
                <SmoothImage
                  src={dest.image}
                  alt={dest.alt}
                  fill
                  sizes={
                    dest.large
                      ? "(max-width: 640px) 100vw, (max-width: 1024px) 92vw, 710px"
                      : "(max-width: 640px) 100vw, (max-width: 1024px) 48vw, 500px"
                  }
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-x-0 bottom-0 h-[42%] bg-gradient-to-t from-deep-navy/90 via-deep-navy/45 to-transparent pointer-events-none" />
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 lg:p-6 text-on-deep-navy">
                  <h3
                    className={cn(
                      "text-on-deep-navy leading-tight",
                      dest.large
                        ? "font-headline text-[21px] sm:text-headline-md"
                        : "font-title text-[18px] sm:text-title-lg"
                    )}
                  >
                    {dest.name}
                  </h3>
                  <p className="font-body text-[13px] sm:text-body-sm text-on-deep-navy/90 mt-0.5 line-clamp-1 sm:line-clamp-2">
                    {dest.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. FEATURED TOURS */}
      <section id="tour-yeu-thich" className="cv-section bg-surface py-12 lg:py-16 border-t border-outline">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8 lg:px-12 flex flex-col gap-10">
          <header className="w-full flex flex-col gap-2">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-navy text-balance">
              Hành trình được yêu thích nhất
            </h2>
            <p className="font-body text-body-md text-on-surface-muted text-pretty">
              Lịch trình chọn lọc kỹ lưỡng, giá trọn gói minh bạch và khởi hành hàng tuần.
            </p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
            {FEATURED_HOME_TOURS.map((tour) => (
              <article key={tour.slug} className="group flex flex-col h-full">
                <Link
                  href={`/tour/${tour.slug}`}
                  className="relative block rounded-lg overflow-hidden aspect-[4/3] bg-surface-light"
                >
                  <SmoothImage
                    src={tour.image}
                    alt={tour.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 48vw, 390px"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {tour.discountBadge && tour.slug === "da-nang-hoi-an-ba-na-hills" && (
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-warm-coral text-on-warm-coral font-label text-label-sm font-semibold">
                      {tour.discountBadge}
                    </span>
                  )}
                </Link>

                <div className="pt-4 flex flex-col flex-1 gap-3">
                  <div className="flex flex-col gap-1.5">
                    <p className="font-body text-body-sm text-ocean-blue font-medium">
                      Khởi hành {tour.departureFullLabel === "TP. Hồ Chí Minh" ? "TP.HCM" : tour.departureFullLabel} · {tour.durationFull} · {tour.dateDisplay}
                    </p>
                    <h3 className="font-title text-title-lg text-deep-navy text-balance">
                      <Link
                        href={`/tour/${tour.slug}`}
                        className="hover:text-ocean-blue transition-colors"
                      >
                        {tour.title}
                      </Link>
                    </h3>
                  </div>

                  <div className="mt-auto pt-3 border-t border-outline flex items-center justify-between gap-4">
                    <div className="flex flex-col">
                      <span className="font-label text-label-sm text-on-surface-muted">
                        Giá trọn gói
                      </span>
                      <span className="font-title text-title-lg text-deep-navy font-bold tabular-nums">
                        {formatVND(tour.price)}
                      </span>
                    </div>
                    <Link
                      href={`/tour/${tour.slug}`}
                      className="shrink-0 whitespace-nowrap inline-flex items-center justify-center px-4 py-2 rounded-md bg-deep-navy text-on-deep-navy font-label text-label-md hover:bg-ocean-blue transition-colors"
                    >
                      Xem chi tiết
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE US */}
      <section id="vi-sao-chon" className="cv-section bg-surface-light py-14 lg:py-16">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8 lg:px-12 flex flex-col gap-10">
          <header className="w-full flex flex-col gap-2">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-navy text-balance">
              Vì sao khách hàng tin chọn Hải Âu Travel?
            </h2>
            <p className="font-body text-body-md text-on-surface-muted text-pretty">
              Chuẩn bị chỉn chu trong từng khâu để bạn an tâm tận hưởng kỳ nghỉ trọn vẹn.
            </p>
          </header>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-outline">
            {WHY_CHOOSE_ITEMS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className={cn(
                    "flex flex-col gap-2.5",
                    idx === 0 && "lg:pr-8",
                    idx > 0 && idx < 3 && "lg:px-8",
                    idx === 3 && "lg:pl-8"
                  )}
                >
                  <Icon className="w-7 h-7 text-ocean-blue shrink-0" aria-hidden="true" />
                  <h3 className="font-title text-title-md text-deep-navy">{item.title}</h3>
                  <p className="font-body text-body-sm text-on-surface-muted text-pretty">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. PROMOTIONAL BANNER */}
      <section id="uu-dai" className="cv-section bg-surface py-14 lg:py-20">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 rounded-lg overflow-hidden bg-deep-navy">
            <div className="lg:col-span-6 p-7 sm:p-8 md:p-10 lg:p-12 flex flex-col justify-center gap-6 text-on-deep-navy">
              <div className="flex flex-col gap-3">
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-deep-navy text-balance">
                  Ưu đãi 2026 cho gia đình &amp; nhóm bạn
                </h2>
                <p className="font-body text-body-md text-on-deep-navy/90 text-pretty">
                  Đặt tour sớm trước 30 ngày hoặc đi theo nhóm từ 4 khách để nhận mức giá tiết kiệm cùng nhiều quyền lợi nâng hạng dịch vụ.
                </p>
              </div>

              <ul className="flex flex-col gap-2.5 text-body-sm text-on-deep-navy">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2
                    className="w-5 h-5 text-warm-coral shrink-0"
                    aria-hidden="true"
                  />
                  <span>Giảm đến 20% cho các tuyến biển đảo trong nước</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2
                    className="w-5 h-5 text-warm-coral shrink-0"
                    aria-hidden="true"
                  />
                  <span>Ưu đãi nhóm từ 4 khách &amp; miễn phí đưa đón sân bay</span>
                </li>
              </ul>

              <div className="pt-1">
                <Link
                  href="/tour?region=domestic"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-warm-coral text-on-warm-coral font-label text-label-lg hover:brightness-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-surface transition-all"
                >
                  <span>Khám phá ưu đãi</span>
                  <ArrowRight className="w-5 h-5" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="relative lg:col-span-6 min-h-[260px] sm:min-h-[320px] lg:min-h-[420px]">
              <SmoothImage
                src="/images/offer_banner_family_group_3x.webp"
                alt="Gia đình Việt Nam vui vẻ dạo bước bên bờ biển nắng ấm"
                fill
                sizes="(max-width: 1024px) 100vw, 612px"
                className="object-cover object-center"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 6. CUSTOMER REVIEWS */}
      <section className="cv-section bg-surface-light py-14 lg:py-16">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8 lg:px-12 flex flex-col gap-10">
          <header className="w-full flex flex-col gap-2">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-navy text-balance">
              Cảm nhận từ những chuyến đi thực tế
            </h2>
            <p className="font-body text-body-md text-on-surface-muted text-pretty">
              Chia sẻ chân thực của khách hàng sau khi đồng hành cùng Hải Âu Travel.
            </p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {HOME_REVIEWS.map((review) => (
              <blockquote key={review.author} className="flex flex-col gap-5">
                <p className="font-body text-body-md text-on-surface text-pretty">
                  {review.quote}
                </p>
                <footer className="mt-auto pt-3 border-t border-outline flex flex-col">
                  <cite className="not-italic font-title text-title-md text-deep-navy">
                    {review.author}
                  </cite>
                  <span className="font-body text-body-sm text-on-surface-muted">
                    {review.tourLabel}
                  </span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 7. TRAVEL BLOG */}
      <section id="cam-nang" className="cv-section bg-surface py-14 lg:py-20">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8 lg:px-12 flex flex-col gap-10">
          <header className="w-full flex flex-col gap-2">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-navy text-balance">
              Cẩm nang du lịch
            </h2>
            <p className="font-body text-body-md text-on-surface-muted text-pretty">
              Gợi ý lịch trình, điểm check-in và trải nghiệm ẩm thực địa phương dành cho bạn.
            </p>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Featured Article */}
            <article className="lg:col-span-6 flex flex-col gap-4 group">
              <Link
                href={HOME_BLOG_FEATURED.href}
                className="relative block rounded-lg overflow-hidden aspect-[16/10] bg-surface-light"
              >
                <SmoothImage
                  src={HOME_BLOG_FEATURED.image}
                  alt={HOME_BLOG_FEATURED.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 600px"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </Link>
              <div className="flex flex-col gap-2">
                <span className="font-label text-label-sm text-ocean-blue font-semibold">
                  {HOME_BLOG_FEATURED.category}
                </span>
                <h3 className="font-headline text-headline-md text-deep-navy text-balance">
                  <Link
                    href={HOME_BLOG_FEATURED.href}
                    className="hover:text-ocean-blue transition-colors"
                  >
                    {HOME_BLOG_FEATURED.title}
                  </Link>
                </h3>
                <p className="font-body text-body-md text-on-surface-muted text-pretty">
                  {HOME_BLOG_FEATURED.excerpt}
                </p>
              </div>
            </article>

            {/* Secondary 3 Articles */}
            <div className="lg:col-span-6 flex flex-col divide-y divide-outline">
              {HOME_BLOG_SECONDARY.map((post, idx) => (
                <article
                  key={post.title}
                  className={cn(
                    "group flex items-start gap-4 sm:gap-5",
                    idx === 0 && "pb-6",
                    idx === 1 && "py-6",
                    idx === 2 && "pt-6"
                  )}
                >
                  <Link
                    href={post.href}
                    className="relative shrink-0 w-28 sm:w-36 aspect-[4/3] rounded-md overflow-hidden bg-surface-light"
                  >
                    <SmoothImage
                      src={post.image}
                      alt={post.alt}
                      fill
                      sizes="(max-width: 640px) 112px, 144px"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </Link>
                  <div className="flex flex-col gap-1.5 min-w-0">
                    <span className="font-label text-label-sm text-ocean-blue font-semibold">
                      {post.category}
                    </span>
                    <h3 className="font-title text-title-md text-deep-navy text-balance">
                      <Link
                        href={post.href}
                        className="hover:text-ocean-blue transition-colors"
                      >
                        {post.title}
                      </Link>
                    </h3>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
