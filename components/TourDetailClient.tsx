"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  Bus,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Phone,
  PlaneTakeoff,
  Ticket,
  X,
  XCircle,
} from "lucide-react";
import SmoothImage from "@/components/SmoothImage";
import CustomSelect from "@/components/CustomSelect";
import type { TourItem } from "@/lib/data";
import { cn, formatVND } from "@/lib/utils";

const ADULT_OPTIONS = [
  { value: "1 khách", label: "1 khách" },
  { value: "2 khách", label: "2 khách" },
  { value: "3 khách", label: "3 khách" },
  { value: "4 khách", label: "4 khách" },
  { value: "5+ khách", label: "5+ khách" },
];

const CHILDREN_OPTIONS = [
  { value: "0 trẻ em", label: "0 trẻ em" },
  { value: "1 trẻ em", label: "1 trẻ em" },
  { value: "2 trẻ em", label: "2 trẻ em" },
];

export default function TourDetailClient({ tour }: { tour: TourItem }) {
  const router = useRouter();
  const [selectedDate, setSelectedDate] = useState(tour.schedules[0].date);
  const [adults, setAdults] = useState("2 khách");
  const [children, setChildren] = useState("0 trẻ em");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [note, setNote] = useState("");
  const [openDays, setOpenDays] = useState<number[]>([0]);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const selectedSchedule =
    tour.schedules.find((s) => s.date === selectedDate) ?? tour.schedules[0];

  const scheduleSelectOptions = tour.schedules.map((s) => ({
    value: s.date,
    label: s.label,
    secondary: formatVND(s.price),
  }));

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowRight") {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev + 1) % tour.gallery.length
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIdx((prev) =>
          prev === null
            ? null
            : (prev - 1 + tour.gallery.length) % tour.gallery.length
        );
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [lightboxIdx, tour.gallery.length]);

  const toggleDay = (index: number) => {
    setOpenDays((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const qs = new URLSearchParams({
      tour: tour.slug,
      name: name.trim(),
      phone: phone.trim(),
      date: selectedSchedule.label,
      adults,
      children,
      price: formatVND(selectedSchedule.price),
      note: note.trim(),
    });
    router.push(`/xac-nhan-dat-tour?${qs.toString()}`);
  };

  return (
    <>
      {/* BREADCRUMB, TITLE & KEY ATTRIBUTES */}
      <section className="bg-surface pt-8 pb-6 lg:pt-10 lg:pb-8">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8 lg:px-12 flex flex-col gap-5">
          <nav
            aria-label="Đường dẫn"
            className="flex flex-wrap items-center gap-2 text-body-sm text-on-surface-muted"
          >
            <Link href="/" className="hover:text-ocean-blue transition-colors">
              Trang chủ
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/tour" className="hover:text-ocean-blue transition-colors">
              Tour du lịch
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-deep-navy font-medium">{tour.shortTitle}</span>
          </nav>

          <div className="flex flex-col gap-3 w-full">
            <h1 className="w-full font-headline text-headline-lg-mobile md:text-headline-lg text-deep-navy">
              {tour.title}
            </h1>
            <p className="w-full font-body text-body-md md:text-body-lg text-on-surface-muted">
              {tour.subtitle}
            </p>
          </div>

          {/* 4 Key Attributes Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 py-4 border-y border-outline">
            <div className="flex items-center gap-3">
              <Clock className="w-[22px] h-[22px] text-ocean-blue shrink-0" aria-hidden="true" />
              <div className="flex flex-col min-w-0">
                <span className="font-label text-label-sm text-on-surface-muted">
                  Thời gian
                </span>
                <span className="font-title text-title-md text-deep-navy truncate">
                  {tour.durationFull}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <PlaneTakeoff className="w-[22px] h-[22px] text-ocean-blue shrink-0" aria-hidden="true" />
              <div className="flex flex-col min-w-0">
                <span className="font-label text-label-sm text-on-surface-muted">
                  Điểm khởi hành
                </span>
                <span className="font-title text-title-md text-deep-navy truncate">
                  {tour.departureFullLabel}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Bus className="w-[22px] h-[22px] text-ocean-blue shrink-0" aria-hidden="true" />
              <div className="flex flex-col min-w-0">
                <span className="font-label text-label-sm text-on-surface-muted">
                  Phương tiện
                </span>
                <span className="font-title text-title-md text-deep-navy truncate">
                  {tour.transport}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Ticket className="w-[22px] h-[22px] text-ocean-blue shrink-0" aria-hidden="true" />
              <div className="flex flex-col min-w-0">
                <span className="font-label text-label-sm text-on-surface-muted">
                  Mã tour
                </span>
                <span className="font-title text-title-md text-deep-navy tabular-nums">
                  {tour.code}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EDITORIAL PHOTO GALLERY */}
      <section aria-label="Thư viện ảnh điểm đến" className="bg-surface pb-10 lg:pb-12">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-4">
            <button
              type="button"
              onClick={() => setLightboxIdx(0)}
              aria-label={`Xem ảnh lớn: ${tour.gallery[0].alt}`}
              className="group relative lg:col-span-7 rounded-lg overflow-hidden h-[250px] sm:h-[360px] lg:h-[440px] bg-surface-light cursor-pointer text-left"
            >
              <SmoothImage
                src={tour.gallery[0].src}
                alt={tour.gallery[0].alt}
                fill
                priority
                quality={85}
                sizes="(max-width: 1024px) 100vw, 710px"
                className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
              />
            </button>

            <div className="lg:col-span-5 grid grid-cols-2 grid-rows-2 gap-3 lg:gap-4 h-[250px] sm:h-[320px] lg:h-[440px]">
              <button
                type="button"
                onClick={() => setLightboxIdx(1)}
                aria-label={`Xem ảnh lớn: ${tour.gallery[1].alt}`}
                className="group relative col-span-2 rounded-lg overflow-hidden bg-surface-light cursor-pointer"
              >
                <SmoothImage
                  src={tour.gallery[1].src}
                  alt={tour.gallery[1].alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 500px"
                  className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                />
              </button>
              <button
                type="button"
                onClick={() => setLightboxIdx(2)}
                aria-label={`Xem ảnh lớn: ${tour.gallery[2].alt}`}
                className="group relative rounded-lg overflow-hidden bg-surface-light cursor-pointer"
              >
                <SmoothImage
                  src={tour.gallery[2].src}
                  alt={tour.gallery[2].alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 50vw, 250px"
                  className="object-cover group-hover:scale-[1.04] transition-transform duration-500"
                />
              </button>
              <button
                type="button"
                onClick={() => setLightboxIdx(3)}
                aria-label={`Xem ảnh lớn: ${tour.gallery[3].alt}`}
                className="group relative rounded-lg overflow-hidden bg-surface-light cursor-pointer"
              >
                <SmoothImage
                  src={tour.gallery[3].src}
                  alt={tour.gallery[3].alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 50vw, 250px"
                  className="object-cover group-hover:scale-[1.04] transition-transform duration-500"
                />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT (8 COLS) + STICKY BOOKING PANEL (4 COLS) */}
      <section className="bg-surface pb-28 lg:pb-24">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* LEFT COLUMN */}
          <div className="lg:col-span-8 flex flex-col gap-12">
            {/* 1. LỊCH KHỞI HÀNH */}
            <div className="flex flex-col gap-5">
              <div className="flex flex-col gap-1">
                <h2 className="font-headline text-headline-md text-deep-navy">
                  Lịch khởi hành sắp tới
                </h2>
                <p className="font-body text-body-sm text-on-surface-muted">
                  Chọn ngày khởi hành phù hợp để giữ chỗ với mức giá ưu đãi.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {tour.schedules.map((sched) => {
                  const isActive = sched.date === selectedSchedule.date;
                  return (
                    <button
                      key={sched.date}
                      type="button"
                      onClick={() => setSelectedDate(sched.date)}
                      className={cn(
                        "text-left p-4 rounded-lg flex items-center justify-between gap-4 cursor-pointer transition-all duration-150 hover:-translate-y-0.5",
                        isActive
                          ? "border-2 border-ocean-blue bg-soft-aqua/50"
                          : "border border-outline bg-surface hover:border-ocean-blue hover:bg-soft-aqua/25"
                      )}
                    >
                      <div className="flex flex-col">
                        <span className="font-title text-title-md text-deep-navy tabular-nums">
                          {sched.label}
                        </span>
                        <span
                          className={cn(
                            "font-body text-body-sm",
                            isActive
                              ? "text-deep-navy font-medium"
                              : "text-on-surface-muted"
                          )}
                        >
                          Còn {sched.seatsLeft} chỗ
                          {sched.badge ? ` · ${sched.badge}` : ""}
                        </span>
                      </div>
                      <span className="font-title text-title-md text-deep-navy font-bold tabular-nums shrink-0">
                        {formatVND(sched.price)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. LỊCH TRÌNH CHI TIẾT */}
            <div id="lich-trinh" className="flex flex-col gap-5 pt-6 border-t border-outline scroll-mt-24">
              <div className="flex flex-col gap-1">
                <h2 className="font-headline text-headline-md text-deep-navy">
                  Lịch trình chi tiết
                </h2>
                <p className="font-body text-body-sm text-on-surface-muted">
                  Bấm vào từng ngày để xem nhanh hoạt động theo buổi.
                </p>
              </div>

              <div className="flex flex-col divide-y divide-outline">
                {tour.itinerary.map((item, idx) => {
                  const isOpen = openDays.includes(idx);
                  return (
                    <div key={item.day} className="py-4">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => toggleDay(idx)}
                        className="w-full flex items-start sm:items-center justify-between gap-4 text-left cursor-pointer hover:text-ocean-blue transition-colors"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3">
                          <span className="font-label text-label-md text-ocean-blue font-semibold shrink-0">
                            {item.day}
                          </span>
                          <h3 className="font-title text-title-md text-deep-navy">
                            {item.title}
                          </h3>
                        </div>
                        <ChevronDown
                          className={cn(
                            "w-5 h-5 text-on-surface-muted shrink-0 transition-transform duration-200 mt-0.5 sm:mt-0",
                            isOpen && "rotate-180 text-ocean-blue"
                          )}
                          aria-hidden="true"
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                          >
                            <ul className="pt-3 pl-0 md:pl-16 text-body-sm text-on-surface-muted flex flex-col gap-2">
                              {item.activities.map((act) => (
                                <li key={act.period}>
                                  <strong className="text-deep-navy font-semibold">
                                    {act.period}:
                                  </strong>{" "}
                                  {act.text}
                                </li>
                              ))}
                            </ul>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 3. DỊCH VỤ BAO GỒM & KHÔNG BAO GỒM */}
            <div className="bg-surface-light rounded-lg p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="flex flex-col gap-3">
                <h2 className="font-title text-title-lg text-deep-navy">
                  Dịch vụ bao gồm
                </h2>
                <ul className="flex flex-col gap-2.5 text-body-sm text-on-surface">
                  {tour.inclusions.map((inc) => (
                    <li key={inc} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="w-[18px] h-[18px] text-ocean-blue mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-3">
                <h2 className="font-title text-title-lg text-deep-navy">
                  Không bao gồm
                </h2>
                <ul className="flex flex-col gap-2.5 text-body-sm text-on-surface-muted">
                  {tour.exclusions.map((exc) => (
                    <li key={exc} className="flex items-start gap-2.5">
                      <XCircle
                        className="w-[18px] h-[18px] text-on-surface-muted mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{exc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* 4. CHÍNH SÁCH HOÀN HỦY */}
            <div
              id="hoan-huy"
              className="flex flex-col gap-3 pt-4 border-t border-outline scroll-mt-24"
            >
              <h2 className="font-headline text-headline-md text-deep-navy">
                Chính sách hoàn hủy
              </h2>
              <ul className="flex flex-col gap-2 text-body-sm text-on-surface-muted">
                <li>
                  • <strong className="text-deep-navy font-semibold">Trước 15 ngày:</strong> Hoàn 100% tiền cọc hoặc miễn phí dời ngày khởi hành.
                </li>
                <li>
                  • <strong className="text-deep-navy font-semibold">Từ 7 – 14 ngày:</strong> Phí hủy 30% giá trị tour (hoặc bảo lưu sang tuyến khác).
                </li>
                <li>
                  • <strong className="text-deep-navy font-semibold">Dưới 7 ngày:</strong> Phí hủy 70% giá trị tour do đã xuất vé máy bay và giữ phòng.
                </li>
              </ul>
            </div>

            {/* 5. ĐÁNH GIÁ KHÁCH HÀNG */}
            <div className="flex flex-col gap-6 pt-6 border-t border-outline">
              <div className="flex flex-wrap items-baseline justify-between gap-4">
                <h2 className="font-headline text-headline-md text-deep-navy">
                  Đánh giá từ khách đã đi tour
                </h2>
                <span className="font-label text-label-md text-ocean-blue font-semibold tabular-nums">
                  {tour.rating} ({tour.reviewCount} đánh giá)
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                {tour.reviews.map((rev) => (
                  <blockquote
                    key={rev.author + rev.dateLabel}
                    className="flex flex-col gap-4 p-5 rounded-lg bg-surface-light"
                  >
                    <p className="font-body text-body-md text-on-surface text-pretty">
                      {rev.quote}
                    </p>
                    <footer className="mt-auto pt-3 border-t border-outline flex flex-col">
                      <cite className="not-italic font-title text-title-md text-deep-navy">
                        {rev.author}
                      </cite>
                      <span className="font-body text-body-sm text-on-surface-muted">
                        {rev.dateLabel}
                      </span>
                    </footer>
                  </blockquote>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: STICKY BOOKING PANEL */}
          <aside
            id="booking-form"
            className="lg:col-span-4 lg:sticky lg:top-24 bg-surface border border-outline rounded-lg p-6 shadow-sm flex flex-col gap-5 scroll-mt-24"
          >
            <div className="flex flex-col gap-1 pb-4 border-b border-outline">
              {(selectedSchedule.oldPrice || selectedSchedule.badge) && (
                <div className="flex items-center justify-between gap-2 min-h-[24px]">
                  {selectedSchedule.oldPrice ? (
                    <span className="font-body text-body-sm text-on-surface-muted line-through tabular-nums">
                      {formatVND(selectedSchedule.oldPrice)}
                    </span>
                  ) : (
                    <span />
                  )}
                  {selectedSchedule.badge && (
                    <span className="px-2.5 py-0.5 rounded bg-warm-coral text-on-warm-coral font-label text-label-sm font-semibold">
                      {selectedSchedule.badge}
                    </span>
                  )}
                </div>
              )}
              <div className="flex items-baseline gap-1.5">
                <span className="font-headline text-headline-md text-deep-navy font-bold tabular-nums">
                  {formatVND(selectedSchedule.price)}
                </span>
                <span className="font-body text-body-sm text-on-surface-muted">/ khách</span>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              {/* Custom Select: Ngày khởi hành */}
              <div className="flex flex-col gap-1.5">
                <span className="font-label text-label-md text-deep-navy">
                  Ngày khởi hành
                </span>
                <CustomSelect
                  options={scheduleSelectOptions}
                  value={selectedSchedule.date}
                  onChange={setSelectedDate}
                  ariaLabel="Chọn ngày khởi hành"
                  tabular
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-deep-navy">
                    Người lớn
                  </span>
                  <CustomSelect
                    options={ADULT_OPTIONS}
                    value={adults}
                    onChange={setAdults}
                    ariaLabel="Chọn số lượng người lớn"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <span className="font-label text-label-md text-deep-navy">Trẻ em</span>
                  <CustomSelect
                    options={CHILDREN_OPTIONS}
                    value={children}
                    onChange={setChildren}
                    ariaLabel="Chọn số lượng trẻ em"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="booking-name"
                  className="font-label text-label-md text-deep-navy"
                >
                  Họ và tên
                </label>
                <input
                  id="booking-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Nguyễn Văn An"
                  className="w-full px-3.5 py-2.5 rounded-md border border-outline bg-surface text-body-md text-on-surface placeholder:text-on-surface-muted/70 hover:border-ocean-blue focus:border-ocean-blue focus:outline-none focus:ring-2 focus:ring-ocean-blue/25 transition-colors"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="booking-phone"
                  className="font-label text-label-md text-deep-navy"
                >
                  Số điện thoại
                </label>
                <input
                  id="booking-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="0901 234 567"
                  className="w-full px-3.5 py-2.5 rounded-md border border-outline bg-surface text-body-md text-on-surface placeholder:text-on-surface-muted/70 hover:border-ocean-blue focus:border-ocean-blue focus:outline-none focus:ring-2 focus:ring-ocean-blue/25 transition-colors tabular-nums"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="booking-note"
                  className="font-label text-label-md text-deep-navy"
                >
                  Ghi chú (tùy chọn)
                </label>
                <textarea
                  id="booking-note"
                  rows={2}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Yêu cầu phòng liền kề, ăn chay..."
                  className="w-full px-3.5 py-2.5 rounded-md border border-outline bg-surface text-body-md text-on-surface placeholder:text-on-surface-muted/70 hover:border-ocean-blue focus:border-ocean-blue focus:outline-none focus:ring-2 focus:ring-ocean-blue/25 transition-colors"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-warm-coral text-on-warm-coral font-label text-label-lg hover:brightness-95 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-navy transition-all cursor-pointer"
              >
                <span>Gửi yêu cầu đặt tour</span>
                <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </form>

            <div className="pt-3 border-t border-outline flex items-center justify-between text-body-sm text-on-surface-muted">
              <span>Cần tư vấn gấp?</span>
              <a
                href="tel:1900xxxxxx"
                className="inline-flex items-center gap-1.5 text-deep-navy font-semibold hover:text-ocean-blue transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>1900 xxxxxx</span>
              </a>
            </div>
          </aside>
        </div>
      </section>

      {/* MOBILE STICKY CTA BAR */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-surface/95 backdrop-blur-md border-t border-outline px-5 py-3 flex items-center justify-between gap-4 shadow-lg">
        <div className="flex flex-col">
          <span className="font-label text-label-sm text-on-surface-muted">
            Giá trọn gói
          </span>
          <span className="font-title text-title-lg text-deep-navy font-bold tabular-nums">
            {formatVND(selectedSchedule.price)}
          </span>
        </div>
        <a
          href="#booking-form"
          className="inline-flex items-center justify-center px-6 py-3 rounded-md bg-warm-coral text-on-warm-coral font-label text-label-lg hover:brightness-95 transition-all"
        >
          Đặt tour ngay
        </a>
      </div>

      {/* LIGHTBOX MODAL */}
      <AnimatePresence>
        {lightboxIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setLightboxIdx(null)}
            className="fixed inset-0 z-[70] bg-deep-navy/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label="Xem ảnh thư viện tour"
          >
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label="Đóng ảnh"
              className="absolute top-5 right-5 inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface/15 text-on-deep-navy hover:bg-surface/25 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIdx(
                  (lightboxIdx - 1 + tour.gallery.length) % tour.gallery.length
                );
              }}
              aria-label="Ảnh trước"
              className="absolute left-3 sm:left-6 inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface/15 text-on-deep-navy hover:bg-surface/25 transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-6 h-6" aria-hidden="true" />
            </button>

            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl aspect-[16/10] rounded-lg overflow-hidden bg-deep-navy"
            >
              <SmoothImage
                src={tour.gallery[lightboxIdx].src}
                alt={tour.gallery[lightboxIdx].alt}
                fill
                sizes="90vw"
                className="object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-deep-navy/85 to-transparent p-4 sm:p-5 flex items-center justify-between gap-4 text-on-deep-navy text-body-sm">
                <span>{tour.gallery[lightboxIdx].alt}</span>
                <span className="tabular-nums shrink-0 opacity-85">
                  {lightboxIdx + 1} / {tour.gallery.length}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIdx((lightboxIdx + 1) % tour.gallery.length);
              }}
              aria-label="Ảnh tiếp theo"
              className="absolute right-3 sm:right-6 inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface/15 text-on-deep-navy hover:bg-surface/25 transition-colors cursor-pointer"
            >
              <ChevronRight className="w-6 h-6" aria-hidden="true" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
