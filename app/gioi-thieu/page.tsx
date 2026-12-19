import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Headphones,
  Map,
  Phone,
  Wallet,
} from "lucide-react";
import SmoothImage from "@/components/SmoothImage";
import { TEAM_MEMBERS } from "@/lib/data";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Giới thiệu",
  description:
    "Từ năm 2016, Hải Âu Travel thiết kế những chuyến đi vừa nhịp, chi phí minh bạch và đồng hành tận tâm tại Việt Nam và quốc tế.",
  openGraph: {
    title: "Giới thiệu | Hải Âu Travel",
    description:
      "Từ năm 2016, Hải Âu Travel thiết kế những chuyến đi vừa nhịp, chi phí minh bạch và đồng hành tận tâm.",
    images: ["/images/hero_vietnam_bay_3x.webp"],
  },
};

const MILESTONE_STATS = [
  { value: "10+ năm", label: "Kinh nghiệm tổ chức tour trong nước & quốc tế" },
  { value: "28.000+", label: "Khách hàng cá nhân & gia đình đã đồng hành" },
  { value: "45+", label: "Tuyến hành trình chọn lọc khởi hành hàng tuần" },
  { value: "98%", label: "Tỷ lệ khách hàng hài lòng & giới thiệu bạn bè" },
];

const CORE_VALUES = [
  {
    icon: Map,
    title: "Lịch trình vừa nhịp",
    description:
      "Không nhồi nhét điểm tham quan, luôn dành khoảng nghỉ hợp lý cho gia đình có trẻ nhỏ và người lớn tuổi.",
  },
  {
    icon: Wallet,
    title: "Chi phí minh bạch",
    description:
      "Báo giá trọn gói rõ ràng từng hạng mục bao gồm và chưa bao gồm, không phát sinh phụ phí ẩn.",
  },
  {
    icon: BadgeCheck,
    title: "Dịch vụ chọn lọc",
    description:
      "Khách sạn 4–5 sao vị trí thuận tiện, xe đời mới và thực đơn địa phương được kiểm tra định kỳ.",
  },
  {
    icon: Headphones,
    title: "Đồng hành 24/7",
    description:
      "Điều hành viên theo sát từng đoàn từ lúc tư vấn thủ tục, ra sân bay cho tới khi kết thúc hành trình.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* PAGE INTRODUCTION (Full-width consistent with all screens) */}
      <section className="bg-surface-light border-b border-outline pt-7 pb-10 lg:pt-10 lg:pb-12">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8 lg:px-12 flex flex-col gap-5">
          <nav
            aria-label="Đường dẫn"
            className="flex items-center gap-2 text-body-sm text-on-surface-muted"
          >
            <Link href="/" className="hover:text-ocean-blue transition-colors">
              Trang chủ
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-deep-navy font-medium">Giới thiệu</span>
          </nav>

          <header className="w-full flex flex-col gap-3">
            <h1 className="w-full font-display text-display-xl-mobile md:text-headline-lg lg:text-display-xl text-deep-navy">
              Hành trình thong thả và đáng nhớ
            </h1>
            <p className="w-full font-body text-body-md lg:text-body-lg text-on-surface-muted">
              Từ năm 2016, Hải Âu Travel thiết kế những chuyến đi vừa nhịp, chi
              phí minh bạch và đồng hành tận tâm.
            </p>
          </header>
        </div>
      </section>

      {/* BRAND STORY (55% Photo / 45% Story) + MILESTONE STATS */}
      <section className="bg-surface py-12 lg:py-16">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8 lg:px-12 flex flex-col gap-12">
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-center">
            <div className="relative lg:w-[55%] w-full rounded-md overflow-hidden aspect-[16/10] bg-surface-light">
              <SmoothImage
                src="/images/hero_vietnam_bay_3x.webp"
                alt="Khung cảnh vịnh biển Việt Nam thanh bình lúc bình minh"
                fill
                priority
                quality={85}
                sizes="(max-width: 1024px) 100vw, 670px"
                className="object-cover"
              />
            </div>

            <div className="lg:w-[45%] flex flex-col gap-4">
              <span className="text-label-sm font-label text-ocean-blue font-semibold uppercase tracking-wider">
                Câu chuyện thương hiệu
              </span>
              <h2 className="font-headline text-headline-md text-deep-navy">
                Du lịch là tận hưởng, không phải chạy đua
              </h2>
              <p className="font-body text-body-md text-on-surface-muted text-pretty">
                Khởi đầu từ một nhóm hướng dẫn viên trẻ yêu thích khám phá văn
                hóa bản địa, Hải Âu Travel tin rằng một kỳ nghỉ trọn vẹn là khi
                cả ông bà, ba mẹ và con nhỏ đều có thời gian tận hưởng cảnh đẹp
                mà không bị mệt mỏi vì lịch trình dày đặc.
              </p>
              <p className="font-body text-body-md text-on-surface-muted text-pretty">
                Mỗi tuyến tour đều được đội ngũ khảo sát trực tiếp, tối ưu thời
                gian di chuyển, chọn lọc khách sạn thuận tiện và công khai rõ
                ràng toàn bộ chi phí ngay từ đầu.
              </p>
            </div>
          </div>

          {/* 4-Column Stat Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 lg:gap-0 py-6 lg:py-8 border-y border-outline lg:divide-x lg:divide-outline">
            {MILESTONE_STATS.map((stat, idx) => (
              <div
                key={stat.label}
                className={cn(
                  "bg-surface-light border border-outline rounded-xl p-4 lg:bg-transparent lg:border-0 lg:rounded-none lg:p-0 flex flex-col gap-1.5",
                  idx === 0 && "lg:pr-8",
                  idx > 0 && idx < 3 && "lg:px-8",
                  idx === 3 && "lg:pl-8"
                )}
              >
                <span className="font-display text-headline-lg-mobile md:text-headline-lg text-deep-navy font-bold tabular-nums">
                  {stat.value}
                </span>
                <span className="font-body text-body-sm text-on-surface-muted leading-snug">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CORE VALUES (Full-width header + 4 borderless pillars) */}
      <section className="bg-surface-light py-14 lg:py-16">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8 lg:px-12 flex flex-col gap-10">
          <header className="w-full flex flex-col gap-2">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-navy text-balance">
              Điều chúng tôi giữ trọn trong mỗi chuyến đi
            </h2>
            <p className="font-body text-body-md text-on-surface-muted text-pretty">
              Bốn nguyên tắc vận hành giúp Hải Âu Travel duy trì chất lượng đồng
              đều qua nhiều năm.
            </p>
          </header>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-outline">
            {CORE_VALUES.map((item, idx) => {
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
                  <Icon
                    className="w-7 h-7 text-ocean-blue shrink-0"
                    aria-hidden="true"
                  />
                  <h3 className="font-title text-title-md text-deep-navy">
                    {item.title}
                  </h3>
                  <p className="font-body text-body-sm text-on-surface-muted text-pretty">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* TEAM SECTION */}
      <section className="bg-surface py-14 lg:py-16">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8 lg:px-12 flex flex-col gap-10">
          <header className="w-full flex flex-col gap-2">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-navy text-balance">
              Đội ngũ điều hành &amp; hướng dẫn viên
            </h2>
            <p className="font-body text-body-md text-on-surface-muted text-pretty">
              Những người trực tiếp thiết kế cung đường và đồng hành cùng bạn
              trên mỗi chuyến đi.
            </p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TEAM_MEMBERS.map((member) => (
              <article key={member.name} className="flex flex-col gap-4">
                <div className="flex items-center gap-4">
                  <div className="relative w-16 h-16 rounded-full overflow-hidden shrink-0 bg-surface-light">
                    <SmoothImage
                      src={member.avatar}
                      alt={member.alt}
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-col">
                    <h3 className="font-title text-title-lg text-deep-navy">
                      {member.name}
                    </h3>
                    <span className="font-body text-body-sm text-ocean-blue">
                      {member.role}
                    </span>
                  </div>
                </div>
                <p className="font-body text-body-sm text-on-surface-muted text-pretty">
                  {member.bio}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* OFFICES & CONSULTATION CTA */}
      <section className="cv-section bg-surface-light border-t border-outline py-14 lg:py-16">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <h2 className="font-headline text-headline-md text-deep-navy text-balance">
                Văn phòng &amp; Thông tin pháp lý
              </h2>
              <p className="font-body text-body-md text-on-surface-muted text-pretty">
                Bạn có thể ghé trực tiếp văn phòng hoặc gọi tổng đài để được tư
                vấn lịch trình phù hợp.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2 border-t border-outline">
              <div className="flex flex-col gap-1">
                <span className="font-title text-title-md text-deep-navy">
                  Trụ sở TP. Hồ Chí Minh
                </span>
                <span className="font-body text-body-sm text-on-surface-muted">
                  128 Nguyễn Huệ, Quận 1, TP. HCM
                </span>
                <span className="text-body-sm text-ocean-blue tabular-nums">
                  08:00 – 18:30 (Thứ 2 – Thứ 7)
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-title text-title-md text-deep-navy">
                  Chi nhánh Hà Nội
                </span>
                <span className="font-body text-body-sm text-on-surface-muted">
                  42 Tràng Tiền, Quận Hoàn Kiếm, Hà Nội
                </span>
                <span className="text-body-sm text-ocean-blue tabular-nums">
                  08:00 – 18:30 (Thứ 2 – Thứ 7)
                </span>
              </div>
            </div>

            <p className="font-body text-body-sm text-on-surface-muted">
              Giấy phép kinh doanh lữ hành quốc tế số: 79-1024/2026/TCDL-GP LHQT
              · Email: lienhe@nklamweb.com
            </p>
          </div>

          <div className="lg:col-span-6 bg-deep-navy text-on-deep-navy rounded-md p-8 lg:p-10 flex flex-col gap-5">
            <h3 className="font-headline text-headline-md text-on-deep-navy text-balance">
              Sẵn sàng cho kỳ nghỉ tiếp theo của gia đình bạn?
            </h3>
            <p className="font-body text-body-md text-on-deep-navy/85 text-pretty">
              Khám phá danh sách tour đang mở bán hoặc liên hệ trực tiếp để đội
              ngũ Hải Âu Travel gợi ý lịch trình riêng.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <Link
                href="/tour"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-warm-coral text-on-warm-coral font-label text-label-lg hover:brightness-95 hover:-translate-y-0.5 transition-[transform,filter] duration-150"
              >
                <span>Khám phá danh sách tour</span>
                <ArrowRight className="w-[18px] h-[18px]" aria-hidden="true" />
              </Link>
              <a
                href="tel:1900xxxxxx"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-md border border-on-deep-navy/30 text-on-deep-navy font-label text-label-lg hover:bg-ocean-blue transition-colors tabular-nums"
              >
                <Phone className="w-[18px] h-[18px]" aria-hidden="true" />
                <span>Gọi 1900 xxxxxx</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
