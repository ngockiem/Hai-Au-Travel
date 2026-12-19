"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  Calendar,
  ChevronDown,
  Clock,
  Compass,
  PlaneTakeoff,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import SmoothImage from "@/components/SmoothImage";
import CustomSelect from "@/components/CustomSelect";
import { TOURS, type TourItem } from "@/lib/data";
import { cn, formatVND, normalizeVietnamese } from "@/lib/utils";

const QUICK_DESTINATIONS = [
  { label: "Đà Nẵng", value: "đà nẵng" },
  { label: "Phú Quốc", value: "phú quốc" },
  { label: "Sapa", value: "sapa" },
  { label: "Nhật Bản", value: "nhật bản" },
  { label: "Thái Lan", value: "thái lan" },
  { label: "Nha Trang", value: "nha trang" },
  { label: "Đà Lạt", value: "đà lạt" },
];

const SORT_OPTIONS = [
  { value: "popular", label: "Phổ biến" },
  { value: "price-asc", label: "Giá thấp đến cao" },
  { value: "price-desc", label: "Giá cao đến thấp" },
  { value: "date-asc", label: "Khởi hành gần nhất" },
];

const DEPARTURE_OPTIONS = [
  { value: "hcm", label: "TP. Hồ Chí Minh" },
  { value: "hanoi", label: "Hà Nội" },
  { value: "danang", label: "Đà Nẵng" },
];

const DESTINATION_OPTIONS = [
  { value: "danang", label: "Đà Nẵng – Hội An" },
  { value: "phuquoc", label: "Phú Quốc" },
  { value: "sapa", label: "Sapa – Tây Bắc" },
  { value: "nhatrang", label: "Nha Trang" },
  { value: "dalat", label: "Đà Lạt" },
  { value: "japan", label: "Nhật Bản" },
  { value: "thailand", label: "Thái Lan" },
  { value: "singapore", label: "Singapore" },
];

const DURATION_OPTIONS = [
  { value: "3n2d", label: "3 ngày 2 đêm" },
  { value: "4n3d", label: "4 ngày 3 đêm" },
  { value: "5plus", label: "5 – 6 ngày" },
];

const MONTH_OPTIONS = [
  { value: "2026-12", label: "Tháng 12 / 2026" },
  { value: "2027-01", label: "Tháng 01 / 2027" },
  { value: "2027-02", label: "Tháng 02 / 2027" },
];

function FilterGroup({
  title,
  defaultOpen = true,
  children,
  className,
}: {
  title: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className={cn("py-5 first:pt-0 last:pb-0", className)}>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className="w-full flex items-center justify-between cursor-pointer py-1 font-label text-label-md text-deep-navy font-semibold select-none"
      >
        <span>{title}</span>
        <ChevronDown
          className={cn(
            "w-[18px] h-[18px] text-on-surface-muted transition-transform duration-200",
            open && "rotate-180"
          )}
          aria-hidden="true"
        />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="pt-3">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function TourListingClient() {
  const searchParams = useSearchParams();

  const [keyword, setKeyword] = useState("");
  const [region, setRegion] = useState<"all" | "domestic" | "international">("all");
  const [departures, setDepartures] = useState<string[]>([]);
  const [destinations, setDestinations] = useState<string[]>([]);
  const [durations, setDurations] = useState<string[]>([]);
  const [months, setMonths] = useState<string[]>([]);
  const [maxBudget, setMaxBudget] = useState<number>(35000000);
  const [sortBy, setSortBy] = useState("popular");
  const [showExtra, setShowExtra] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Sync URL query params into filter state
  useEffect(() => {
    const q = searchParams.get("q") || "";
    const reg = searchParams.get("region");
    const m = searchParams.get("month");

    if (q) setKeyword(q);
    if (reg === "domestic" || reg === "international") {
      setRegion(reg);
    } else if (reg === "all") {
      setRegion("all");
    }
    if (m && ["2026-12", "2027-01", "2027-02"].includes(m)) {
      setMonths([m]);
    }
  }, [searchParams]);

  useEffect(() => {
    if (!drawerOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [drawerOpen]);

  const toggleItem = (
    list: string[],
    setter: React.Dispatch<React.SetStateAction<string[]>>,
    val: string
  ) => {
    setter(list.includes(val) ? list.filter((i) => i !== val) : [...list, val]);
  };

  const resetAllFilters = () => {
    setKeyword("");
    setRegion("all");
    setDepartures([]);
    setDestinations([]);
    setDurations([]);
    setMonths([]);
    setMaxBudget(35000000);
    setSortBy("popular");
  };

  const hasActiveFilters = useMemo(() => {
    return (
      keyword.trim().length > 0 ||
      region !== "all" ||
      departures.length > 0 ||
      destinations.length > 0 ||
      durations.length > 0 ||
      months.length > 0 ||
      maxBudget < 35000000
    );
  }, [keyword, region, departures, destinations, durations, months, maxBudget]);

  const activeFilterLabels = useMemo(() => {
    const labels: string[] = [];
    if (region === "domestic") labels.push("Tour trong nước");
    if (region === "international") labels.push("Tour nước ngoài");
    if (departures.length > 0) {
      const depMap: Record<string, string> = { hcm: "TP.HCM", hanoi: "Hà Nội", danang: "Đà Nẵng" };
      labels.push("Khởi hành: " + departures.map((d) => depMap[d] || d).join(", "));
    }
    if (destinations.length > 0) labels.push(`Điểm đến (${destinations.length})`);
    if (durations.length > 0) labels.push(`Thời lượng (${durations.length})`);
    if (months.length > 0) labels.push(`Tháng khởi hành (${months.length})`);
    if (maxBudget < 35000000) labels.push(`Dưới ${formatVND(maxBudget)}`);
    if (keyword.trim()) labels.push(`"${keyword.trim()}"`);
    return labels;
  }, [region, departures, destinations, durations, months, maxBudget, keyword]);

  const { matchedAll, visibleTours, featuredTour, gridTours } = useMemo(() => {
    const normQuery = normalizeVietnamese(keyword);

    const matched = TOURS.filter((tour) => {
      const matchRegion = region === "all" || tour.region === region;
      const matchDep = departures.length === 0 || departures.includes(tour.departure);
      const matchDest = destinations.length === 0 || destinations.includes(tour.destination);
      const matchDur = durations.length === 0 || durations.includes(tour.durationKey);
      const matchMonth = months.length === 0 || months.includes(tour.month);
      const matchBudget = maxBudget >= 35000000 || tour.price <= maxBudget;
      const matchKeyword =
        !normQuery ||
        normalizeVietnamese(tour.title).includes(normQuery) ||
        normalizeVietnamese(tour.searchKeywords).includes(normQuery) ||
        normalizeVietnamese(tour.destinationLabel).includes(normQuery);

      return (
        matchRegion &&
        matchDep &&
        matchDest &&
        matchDur &&
        matchMonth &&
        matchBudget &&
        matchKeyword
      );
    });

    const visible = matched.filter((t) => !t.isExtra || showExtra || hasActiveFilters);

    const featured = visible.find((t) => t.featured);
    const rest = visible.filter((t) => !t.featured);

    const sortedRest = [...rest].sort((a: TourItem, b: TourItem) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      if (sortBy === "date-asc") return a.dateISO.localeCompare(b.dateISO);
      return a.order - b.order;
    });

    return {
      matchedAll: matched,
      visibleTours: visible,
      featuredTour: featured,
      gridTours: sortedRest,
    };
  }, [keyword, region, departures, destinations, durations, months, maxBudget, sortBy, showExtra, hasActiveFilters]);

  const filterSidebarContent = (
    <div className="flex flex-col divide-y divide-outline">
      {/* Group 1: Khu vực */}
      <FilterGroup title="Khu vực">
        <div className="flex flex-col gap-2.5 text-body-sm">
          {[
            { value: "all" as const, label: "Tất cả tuyến tour" },
            { value: "domestic" as const, label: "Tour trong nước" },
            { value: "international" as const, label: "Tour nước ngoài" },
          ].map((opt) => (
            <label
              key={opt.value}
              className="flex items-center gap-2.5 cursor-pointer hover:text-ocean-blue transition-colors"
            >
              <input
                type="radio"
                name="region"
                value={opt.value}
                checked={region === opt.value}
                onChange={() => setRegion(opt.value)}
                className="accent-ocean-blue w-4 h-4 cursor-pointer"
              />
              <span>{opt.label}</span>
            </label>
          ))}
        </div>
      </FilterGroup>

      {/* Group 2: Điểm khởi hành */}
      <FilterGroup title="Điểm khởi hành">
        <div className="flex flex-col gap-2.5 text-body-sm">
          {DEPARTURE_OPTIONS.map((opt) => (
            <label
              key={opt.value}
              className="flex items-center gap-2.5 cursor-pointer hover:text-ocean-blue transition-colors"
            >
              <input
                type="checkbox"
                checked={departures.includes(opt.value)}
                onChange={() => toggleItem(departures, setDepartures, opt.value)}
                className="accent-ocean-blue w-4 h-4 rounded cursor-pointer"
              />
              <span>{opt.label}</span>
            </label>
          ))}
        </div>
      </FilterGroup>

      {/* Group 3: Điểm đến */}
      <FilterGroup title="Điểm đến">
        <div className="flex flex-col gap-2.5 text-body-sm">
          {DESTINATION_OPTIONS.map((opt) => (
            <label
              key={opt.value}
              className="flex items-center gap-2.5 cursor-pointer hover:text-ocean-blue transition-colors"
            >
              <input
                type="checkbox"
                checked={destinations.includes(opt.value)}
                onChange={() => toggleItem(destinations, setDestinations, opt.value)}
                className="accent-ocean-blue w-4 h-4 rounded cursor-pointer"
              />
              <span>{opt.label}</span>
            </label>
          ))}
        </div>
      </FilterGroup>

      {/* Group 4: Thời lượng */}
      <FilterGroup title="Thời lượng">
        <div className="flex flex-col gap-2.5 text-body-sm">
          {DURATION_OPTIONS.map((opt) => (
            <label
              key={opt.value}
              className="flex items-center gap-2.5 cursor-pointer hover:text-ocean-blue transition-colors"
            >
              <input
                type="checkbox"
                checked={durations.includes(opt.value)}
                onChange={() => toggleItem(durations, setDurations, opt.value)}
                className="accent-ocean-blue w-4 h-4 rounded cursor-pointer"
              />
              <span>{opt.label}</span>
            </label>
          ))}
        </div>
      </FilterGroup>

      {/* Group 5: Ngân sách */}
      <FilterGroup title="Ngân sách mỗi khách">
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between text-body-sm">
            <span className="text-on-surface-muted">Tối đa</span>
            <span className="font-semibold text-deep-navy tabular-nums">
              {maxBudget >= 35000000 ? "Tất cả mức giá" : `Dưới ${formatVND(maxBudget)}`}
            </span>
          </div>
          <input
            type="range"
            min={3000000}
            max={35000000}
            step={500000}
            value={maxBudget}
            onChange={(e) => setMaxBudget(Number(e.target.value))}
            aria-label="Ngân sách tối đa mỗi khách"
            className="editorial-range w-full cursor-pointer"
          />
          <div className="flex items-center justify-between text-label-sm text-on-surface-muted tabular-nums">
            <span>3 tr</span>
            <span>15 tr</span>
            <span>35 tr+</span>
          </div>
        </div>
      </FilterGroup>

      {/* Group 6: Ngày khởi hành */}
      <FilterGroup title="Ngày khởi hành">
        <div className="flex flex-col gap-2.5 text-body-sm">
          {MONTH_OPTIONS.map((opt) => (
            <label
              key={opt.value}
              className="flex items-center gap-2.5 cursor-pointer hover:text-ocean-blue transition-colors"
            >
              <input
                type="checkbox"
                checked={months.includes(opt.value)}
                onChange={() => toggleItem(months, setMonths, opt.value)}
                className="accent-ocean-blue w-4 h-4 rounded cursor-pointer"
              />
              <span>{opt.label}</span>
            </label>
          ))}
        </div>
      </FilterGroup>
    </div>
  );

  return (
    <>
      {/* PAGE INTRODUCTION */}
      <section className="bg-surface-light border-b border-outline pt-7 pb-9 lg:pt-10 lg:pb-12">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8 lg:px-12 flex flex-col gap-6">
          <nav aria-label="Đường dẫn" className="flex items-center gap-2 text-body-sm text-on-surface-muted">
            <Link href="/" className="hover:text-ocean-blue transition-colors">
              Trang chủ
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-deep-navy font-medium">Khám phá hành trình</span>
          </nav>

          <header className="w-full flex flex-col gap-2.5">
            <h1 className="w-full font-display text-display-xl-mobile md:text-headline-lg lg:text-display-xl text-deep-navy">
              Tìm kiếm hành trình tiếp theo của bạn
            </h1>
            <p className="w-full font-body text-body-md lg:text-body-lg text-on-surface-muted">
              Cung đường tuyển chọn với lịch trình thư thả, dịch vụ chỉn chu và giá trọn gói minh bạch.
            </p>
          </header>

          {/* Search Bar + Visual Strip */}
          <div className="flex flex-col lg:flex-row lg:items-center gap-6">
            <div className="flex-1 flex flex-col gap-3.5">
              <div className="bg-surface border border-outline rounded-md p-1.5 flex flex-col sm:flex-row items-stretch sm:items-center gap-2 focus-within:border-ocean-blue transition-colors">
                <div className="flex items-center gap-3 px-3 py-2 flex-1">
                  <Search className="w-5 h-5 text-ocean-blue shrink-0" aria-hidden="true" />
                  <input
                    id="keyword-search"
                    type="text"
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
                    placeholder="Bạn muốn đi đâu? (Đà Nẵng, Phú Quốc, Nhật Bản, Sapa...)"
                    className="w-full border-0 p-0 text-body-md text-on-surface placeholder:text-on-surface-muted/75 focus:outline-none focus:ring-0 bg-transparent"
                  />
                  {keyword && (
                    <button
                      type="button"
                      onClick={() => setKeyword("")}
                      aria-label="Xóa từ khóa tìm kiếm"
                      className="text-on-surface-muted hover:text-deep-navy p-1 cursor-pointer rounded"
                    >
                      <X className="w-[18px] h-[18px]" aria-hidden="true" />
                    </button>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const el = document.getElementById("results-area");
                    el?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="px-6 py-2.5 rounded bg-deep-navy text-on-deep-navy font-label text-label-md font-semibold hover:bg-ocean-blue transition-colors duration-150 cursor-pointer shrink-0"
                >
                  Tìm hành trình
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-body-sm">
                <span className="text-on-surface-muted font-medium">Điểm đến nổi bật:</span>
                {QUICK_DESTINATIONS.map((item) => {
                  const active = normalizeVietnamese(keyword) === normalizeVietnamese(item.value);
                  return (
                    <button
                      key={item.value}
                      type="button"
                      onClick={() => setKeyword(active ? "" : item.label)}
                      className={cn(
                        "underline underline-offset-4 transition-colors cursor-pointer",
                        active
                          ? "text-ocean-blue font-semibold decoration-ocean-blue"
                          : "text-deep-navy hover:text-ocean-blue decoration-outline hover:decoration-ocean-blue"
                      )}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Subtle Editorial Visual Strip */}
            <div className="hidden lg:flex items-center gap-2.5 shrink-0" aria-hidden="true">
              <div className="relative w-24 h-28 rounded overflow-hidden bg-surface">
                <SmoothImage
                  src="/images/destination_da_nang_golden_bridge_3x.webp"
                  alt=""
                  fill
                  sizes="96px"
                  className="object-cover"
                />
              </div>
              <div className="relative w-24 h-28 rounded overflow-hidden translate-y-2 bg-surface">
                <SmoothImage
                  src="/images/tour_kyoto_autumn_3x.webp"
                  alt=""
                  fill
                  sizes="96px"
                  className="object-cover"
                />
              </div>
              <div className="relative w-24 h-28 rounded overflow-hidden bg-surface">
                <SmoothImage
                  src="/images/tour_phu_quoc_resort_3x.webp"
                  alt=""
                  fill
                  sizes="96px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN DISCOVERY LAYOUT */}
      <section id="results-area" className="bg-surface py-8 lg:py-12">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8 lg:px-12 flex flex-col lg:flex-row gap-8 lg:gap-12 items-start">
          {/* Mobile / Tablet Filter Trigger Bar */}
          <div className="w-full lg:hidden flex items-center justify-between gap-4 pb-4 border-b border-outline">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-expanded={drawerOpen}
              className="inline-flex items-center gap-2 px-4 py-2 rounded border border-outline bg-surface text-deep-navy font-label text-label-md hover:border-ocean-blue transition-colors cursor-pointer"
            >
              <SlidersHorizontal className="w-[17px] h-[17px]" aria-hidden="true" />
              <span>Bộ lọc</span>
              {activeFilterLabels.length > 0 && (
                <span className="inline-flex items-center justify-center min-w-5 h-5 px-1 rounded-full bg-ocean-blue text-on-ocean-blue text-[11px] font-semibold tabular-nums">
                  {activeFilterLabels.length}
                </span>
              )}
            </button>
            <span className="text-body-sm text-on-surface-muted tabular-nums">
              Tìm thấy {visibleTours.length} hành trình
            </span>
          </div>

          {/* Mobile Slide-In Filter Drawer */}
          <AnimatePresence>
            {drawerOpen && (
              <>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  onClick={() => setDrawerOpen(false)}
                  className="fixed inset-0 z-50 bg-deep-navy/45 backdrop-blur-[2px] lg:hidden"
                  aria-hidden="true"
                />
                <motion.aside
                  initial={{ x: "-100%" }}
                  animate={{ x: 0 }}
                  exit={{ x: "-100%" }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="fixed inset-y-0 left-0 z-50 w-[300px] max-w-[86vw] bg-surface p-6 overflow-y-auto shadow-2xl lg:hidden flex flex-col"
                >
                  <div className="flex items-center justify-between gap-2 pb-3 border-b border-outline mb-5">
                    <h2 className="font-title text-title-md text-deep-navy">Bộ lọc</h2>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={resetAllFilters}
                        className="text-label-sm font-label text-ocean-blue hover:text-deep-navy transition-colors cursor-pointer"
                      >
                        Đặt lại
                      </button>
                      <button
                        type="button"
                        onClick={() => setDrawerOpen(false)}
                        aria-label="Đóng bộ lọc"
                        className="text-on-surface-muted hover:text-deep-navy p-1 cursor-pointer"
                      >
                        <X className="w-5 h-5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                  <div className="flex-1">{filterSidebarContent}</div>
                  <div className="pt-5 mt-5 border-t border-outline">
                    <button
                      type="button"
                      onClick={() => setDrawerOpen(false)}
                      className="w-full py-2.5 rounded-md bg-deep-navy text-on-deep-navy font-label text-label-md font-semibold hover:bg-ocean-blue transition-colors cursor-pointer"
                    >
                      Xem {visibleTours.length} hành trình
                    </button>
                  </div>
                </motion.aside>
              </>
            )}
          </AnimatePresence>

          {/* Desktop Left Sidebar */}
          <aside className="hidden lg:block w-[240px] shrink-0 sticky top-24">
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-outline mb-5">
              <h2 className="font-title text-title-md text-deep-navy">Bộ lọc</h2>
              <button
                type="button"
                onClick={resetAllFilters}
                className="text-label-sm font-label text-ocean-blue hover:text-deep-navy transition-colors cursor-pointer"
              >
                Đặt lại
              </button>
            </div>
            {filterSidebarContent}
          </aside>

          {/* Right Results Area */}
          <div className="flex-1 min-w-0 w-full flex flex-col gap-9">
            {/* Toolbar */}
            <div className="flex flex-col gap-3 pb-4 border-b border-outline">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                  <p className="font-body text-body-md text-deep-navy font-semibold tabular-nums">
                    Tìm thấy {visibleTours.length} hành trình
                  </p>
                  {hasActiveFilters && (
                    <button
                      type="button"
                      onClick={resetAllFilters}
                      className="inline-flex items-center gap-1 text-label-sm font-label text-ocean-blue hover:text-deep-navy underline underline-offset-4 cursor-pointer"
                    >
                      Xóa bộ lọc
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-2.5">
                  <span className="font-body text-body-sm text-on-surface-muted shrink-0">
                    Sắp xếp theo:
                  </span>
                  <CustomSelect
                    options={SORT_OPTIONS}
                    value={sortBy}
                    onChange={setSortBy}
                    ariaLabel="Sắp xếp danh sách tour"
                    align="right"
                    className="w-52"
                    triggerClassName="py-2 text-body-sm rounded"
                  />
                </div>
              </div>

              {activeFilterLabels.length > 0 && (
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-body-sm text-on-surface-muted">
                  <span>Đang lọc:</span>
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-deep-navy font-medium">
                    {activeFilterLabels.map((lbl, i) => (
                      <span key={lbl} className="inline-flex items-center gap-2.5">
                        {i > 0 && (
                          <span className="text-outline" aria-hidden="true">
                            ·
                          </span>
                        )}
                        <span>{lbl}</span>
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Featured Tour Horizontal Card */}
            {featuredTour && (
              <motion.article
                layout
                initial={false}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className="group flex flex-col lg:flex-row gap-6 lg:gap-10 pb-9 border-b border-outline items-stretch"
              >
                <Link
                  href={`/tour/${featuredTour.slug}`}
                  className="relative lg:w-[55%] shrink-0 block rounded-md overflow-hidden aspect-[16/10] lg:aspect-[16/11] bg-surface-light"
                >
                  <SmoothImage
                    src={featuredTour.image}
                    alt={featuredTour.imageAlt}
                    fill
                    priority
                    quality={85}
                    sizes="(max-width: 1024px) 100vw, 540px"
                    className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </Link>

                <div className="lg:w-[45%] flex flex-col justify-between gap-5 py-1">
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center gap-3 text-label-sm font-label">
                      <span className="text-ocean-blue font-semibold uppercase tracking-wider">
                        Lựa chọn nổi bật
                      </span>
                      <span aria-hidden="true" className="text-outline">
                        •
                      </span>
                      <span className="text-on-surface-muted">
                        {featuredTour.destinationLabel}
                      </span>
                    </div>

                    <h2 className="font-headline text-headline-md text-deep-navy text-balance">
                      <Link
                        href={`/tour/${featuredTour.slug}`}
                        className="hover:text-ocean-blue transition-colors"
                      >
                        {featuredTour.title}
                      </Link>
                    </h2>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-body-sm text-on-surface-muted">
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="w-4 h-4 text-ocean-blue shrink-0" aria-hidden="true" />
                        <span>{featuredTour.durationFull}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <PlaneTakeoff className="w-4 h-4 text-ocean-blue shrink-0" aria-hidden="true" />
                        <span>{featuredTour.departureLabel}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5 tabular-nums">
                        <Calendar className="w-4 h-4 text-ocean-blue shrink-0" aria-hidden="true" />
                        <span>{featuredTour.dateDisplay}</span>
                      </span>
                    </div>

                    <p className="font-body text-body-md text-on-surface-muted text-pretty">
                      {featuredTour.excerpt}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-outline flex flex-wrap items-end justify-between gap-4">
                    <div className="flex flex-col">
                      {featuredTour.oldPrice && (
                        <span className="text-label-sm font-label text-on-surface-muted line-through tabular-nums">
                          {formatVND(featuredTour.oldPrice)}
                        </span>
                      )}
                      <span className="font-headline text-headline-md text-deep-navy font-bold tabular-nums">
                        {formatVND(featuredTour.price)}
                      </span>
                      <span className="text-label-sm font-label text-on-surface-muted">
                        Giá trọn gói / khách
                      </span>
                    </div>

                    <Link
                      href={`/tour/${featuredTour.slug}`}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-warm-coral text-on-warm-coral font-label text-label-md font-semibold hover:brightness-95 hover:-translate-y-0.5 active:translate-y-0 transition-all"
                    >
                      <span>Khám phá hành trình</span>
                      <ArrowRight className="w-[18px] h-[18px]" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </motion.article>
            )}

            {/* Tour Listing Grid */}
            {gridTours.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-x-7 gap-y-10 items-stretch">
                {gridTours.map((tour) => (
                  <motion.article
                    key={tour.slug}
                    layout
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    className="group flex flex-col h-full"
                  >
                    <Link
                      href={`/tour/${tour.slug}`}
                      className="relative block rounded-md overflow-hidden aspect-[4/3] bg-surface-light"
                    >
                      <SmoothImage
                        src={tour.image}
                        alt={tour.imageAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 48vw, 340px"
                        className="object-cover group-hover:scale-[1.04] transition-transform duration-500"
                      />
                    </Link>

                    <div className="pt-4 flex flex-col flex-1 gap-2.5">
                      <p className="text-body-sm text-ocean-blue font-medium">
                        {tour.departureLabel} · {tour.durationShort} · {tour.dateDisplay}
                      </p>
                      <h3 className="font-title text-title-lg text-deep-navy text-balance">
                        <Link
                          href={`/tour/${tour.slug}`}
                          className="hover:text-ocean-blue transition-colors"
                        >
                          {tour.title}
                        </Link>
                      </h3>

                      <div className="mt-auto pt-3 border-t border-outline flex flex-col gap-3">
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="font-headline text-headline-md text-deep-navy font-bold tabular-nums">
                            {formatVND(tour.price)}
                          </span>
                          {tour.oldPrice && (
                            <span className="text-label-sm text-on-surface-muted line-through tabular-nums">
                              {formatVND(tour.oldPrice)}
                            </span>
                          )}
                        </div>
                        <div className="flex items-center justify-between gap-3">
                          <Link
                            href={`/tour/${tour.slug}`}
                            className="inline-flex items-center justify-center px-4 py-2 rounded bg-deep-navy text-on-deep-navy font-label text-label-md hover:bg-ocean-blue transition-colors duration-150"
                          >
                            Xem chi tiết
                          </Link>
                          <Link
                            href={`/tour/${tour.slug}#lich-trinh`}
                            className="text-label-md font-label text-ocean-blue hover:text-deep-navy transition-colors"
                          >
                            Xem lịch trình
                          </Link>
                        </div>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>
            )}

            {/* Empty State */}
            {visibleTours.length === 0 && (
              <div className="bg-surface-light rounded-md p-10 text-center flex flex-col items-center gap-3">
                <Compass className="w-9 h-9 text-ocean-blue" aria-hidden="true" />
                <h3 className="font-title text-title-lg text-deep-navy">
                  Chưa tìm thấy hành trình phù hợp
                </h3>
                <p className="font-body text-body-sm text-on-surface-muted max-w-md">
                  Hãy thử nới rộng ngân sách hoặc bỏ bớt điều kiện lọc để khám phá thêm các tuyến tour đang mở bán.
                </p>
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="mt-2 px-5 py-2.5 rounded bg-warm-coral text-on-warm-coral font-label text-label-md font-semibold hover:brightness-95 transition-all cursor-pointer"
                >
                  Xem tất cả hành trình
                </button>
              </div>
            )}

            {/* Load More / Pagination */}
            {visibleTours.length > 0 && (
              <div className="pt-4 border-t border-outline flex flex-col sm:flex-row items-center justify-between gap-4">
                <span className="text-body-sm text-on-surface-muted tabular-nums">
                  Đang hiển thị {visibleTours.length} trên {matchedAll.length} hành trình chọn lọc
                </span>
                {visibleTours.length < matchedAll.length && (
                  <button
                    type="button"
                    onClick={() => setShowExtra(true)}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded border border-deep-navy text-deep-navy font-label text-label-md font-semibold hover:bg-deep-navy hover:text-on-deep-navy transition-colors duration-150 cursor-pointer"
                  >
                    <span>Xem thêm hành trình</span>
                    <ChevronDown className="w-[18px] h-[18px]" aria-hidden="true" />
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
