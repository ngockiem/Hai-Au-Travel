"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  Phone,
  Users,
} from "lucide-react";
import SmoothImage from "@/components/SmoothImage";
import { TOURS, getTourBySlug } from "@/lib/data";
import { formatVND } from "@/lib/utils";

function parseVND(input: string | null, fallback: number): number {
  if (!input) return fallback;
  const digits = input.replace(/[^\d]/g, "");
  const parsed = Number.parseInt(digits, 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

function parseGuestCount(label: string, fallback: number): number {
  const match = label.match(/\d+/);
  if (!match) return fallback;
  const count = Number.parseInt(match[0], 10);
  return Number.isFinite(count) ? count : fallback;
}

export default function BookingConfirmationClient() {
  const searchParams = useSearchParams();

  const tourSlug = searchParams.get("tour") || "da-nang-hoi-an-ba-na-hills";
  const tour = getTourBySlug(tourSlug) ?? TOURS[0];

  const passengerName = searchParams.get("name")?.trim() || "Nguyễn Văn An";
  const passengerPhone = searchParams.get("phone")?.trim() || "0901 234 567";
  const departureDate =
    searchParams.get("date")?.trim() || tour.schedules[0].label;
  const adultsLabel = searchParams.get("adults")?.trim() || "2 khách";
  const childrenLabel = searchParams.get("children")?.trim() || "0 trẻ em";
  const noteText =
    searchParams.get("note")?.trim() ||
    "Ưu tiên phòng tầng trung, gần nhau cho gia đình.";

  const unitPrice = parseVND(
    searchParams.get("price"),
    tour.schedules[0].price
  );
  const adultCount = Math.max(1, parseGuestCount(adultsLabel, 2));
  const totalEstimated = unitPrice * adultCount;

  const bookingCode = "HA-261224-089";

  return (
    <>
      {/* CONFIRMATION HEADER (Full-width consistent with all screens) */}
      <section className="bg-surface-light border-b border-outline pt-7 pb-9 lg:pt-10 lg:pb-12">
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
              href="/tour"
              className="hover:text-ocean-blue transition-colors"
            >
              Tour du lịch
            </Link>
            <span aria-hidden="true">/</span>
            <Link
              href={`/tour/${tour.slug}`}
              className="hover:text-ocean-blue transition-colors"
            >
              {tour.shortTitle}
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-deep-navy font-medium">Xác nhận đặt tour</span>
          </nav>

          <header className="w-full flex flex-col gap-3">
            <div className="inline-flex items-center gap-2 self-start px-3 py-1 rounded bg-soft-aqua text-on-soft-aqua">
              <CheckCircle2
                className="w-[18px] h-[18px] text-ocean-blue shrink-0"
                aria-hidden="true"
              />
              <span className="font-label text-label-sm tabular-nums">
                Mã đặt tour: {bookingCode}
              </span>
            </div>

            <h1 className="w-full font-display text-display-xl-mobile md:text-headline-lg lg:text-display-xl text-deep-navy">
              Đặt giữ chỗ thành công
            </h1>

            <p className="w-full font-body text-body-md lg:text-body-lg text-on-surface-muted">
              Yêu cầu của bạn đã được ghi nhận. Chuyên viên Hải Âu Travel sẽ gọi
              xác nhận trong vòng 15 phút.
            </p>
          </header>
        </div>
      </section>

      {/* MAIN CONFIRMATION DETAILS (7 COLS) + TOUR SUMMARY (5 COLS) */}
      <section className="bg-surface py-12 lg:py-16">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Passenger Info & Next Steps */}
          <div className="lg:col-span-7 flex flex-col gap-10">
            {/* 1. Thông tin hành khách & liên hệ */}
            <div className="flex flex-col gap-4">
              <h2 className="font-headline text-headline-md text-deep-navy">
                Thông tin người đặt tour
              </h2>

              <dl className="bg-surface-light rounded-lg p-6 border border-outline grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5">
                <div className="flex flex-col gap-1">
                  <dt className="font-label text-label-sm text-on-surface-muted">
                    Họ và tên
                  </dt>
                  <dd className="font-title text-title-md text-deep-navy">
                    {passengerName}
                  </dd>
                </div>

                <div className="flex flex-col gap-1">
                  <dt className="font-label text-label-sm text-on-surface-muted">
                    Số điện thoại liên hệ
                  </dt>
                  <dd className="font-title text-title-md text-deep-navy tabular-nums">
                    {passengerPhone}
                  </dd>
                </div>

                <div className="flex flex-col gap-1">
                  <dt className="font-label text-label-sm text-on-surface-muted">
                    Trạng thái giữ chỗ
                  </dt>
                  <dd className="inline-flex items-center gap-1.5 font-label text-label-md text-ocean-blue font-semibold">
                    <span
                      className="w-2 h-2 rounded-full bg-ocean-blue"
                      aria-hidden="true"
                    />
                    <span>Chờ chuyên viên xác nhận</span>
                  </dd>
                </div>

                <div className="flex flex-col gap-1">
                  <dt className="font-label text-label-sm text-on-surface-muted">
                    Hình thức thanh toán
                  </dt>
                  <dd className="font-body text-body-md text-on-surface">
                    Chưa cần thanh toán ngay
                  </dd>
                </div>

                <div className="sm:col-span-2 flex flex-col gap-1 pt-4 border-t border-outline">
                  <dt className="font-label text-label-sm text-on-surface-muted">
                    Ghi chú kèm theo
                  </dt>
                  <dd className="font-body text-body-sm text-on-surface-muted">
                    {noteText}
                  </dd>
                </div>
              </dl>
            </div>

            {/* 2. Quy trình 3 bước tiếp theo */}
            <div className="flex flex-col gap-5">
              <h2 className="font-headline text-headline-md text-deep-navy">
                Các bước tiếp theo
              </h2>

              <ol className="flex flex-col divide-y divide-outline border-y border-outline">
                <li className="py-5 flex items-start gap-4">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-soft-aqua text-deep-navy font-label text-label-md font-semibold shrink-0 tabular-nums">
                    1
                  </span>
                  <div className="flex flex-col gap-1">
                    <h3 className="font-title text-title-md text-deep-navy">
                      Xác nhận chỗ trống &amp; lịch bay trong 15 phút
                    </h3>
                    <p className="font-body text-body-sm text-on-surface-muted">
                      Chuyên viên tuyến sẽ gọi điện kiểm tra lại số lượng hành
                      khách, giờ bay và các yêu cầu riêng của gia đình bạn.
                    </p>
                  </div>
                </li>

                <li className="py-5 flex items-start gap-4">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-soft-aqua text-deep-navy font-label text-label-md font-semibold shrink-0 tabular-nums">
                    2
                  </span>
                  <div className="flex flex-col gap-1">
                    <h3 className="font-title text-title-md text-deep-navy">
                      Nhận hợp đồng điện tử &amp; đặt cọc linh hoạt
                    </h3>
                    <p className="font-body text-body-sm text-on-surface-muted">
                      Sau khi chốt lịch trình, bạn chỉ cần đặt cọc 30% qua
                      chuyển khoản ngân hàng hoặc trực tiếp tại văn phòng Hải Âu
                      Travel.
                    </p>
                  </div>
                </li>

                <li className="py-5 flex items-start gap-4">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-soft-aqua text-deep-navy font-label text-label-md font-semibold shrink-0 tabular-nums">
                    3
                  </span>
                  <div className="flex flex-col gap-1">
                    <h3 className="font-title text-title-md text-deep-navy">
                      Nhận vé máy bay &amp; thông tin hướng dẫn viên
                    </h3>
                    <p className="font-body text-body-sm text-on-surface-muted">
                      Trước ngày khởi hành 5 ngày, bạn sẽ nhận đầy đủ mã vé,
                      thông tin khách sạn và số liên hệ trưởng đoàn.
                    </p>
                  </div>
                </li>
              </ol>
            </div>

            {/* 3. Navigation Actions */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/tour"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-deep-navy text-on-deep-navy font-label text-label-lg hover:bg-ocean-blue hover:-translate-y-0.5 transition-[transform,background-color] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ocean-blue"
              >
                <span>Khám phá thêm hành trình</span>
                <ArrowRight className="w-[18px] h-[18px]" aria-hidden="true" />
              </Link>

              <Link
                href="/"
                className="inline-flex items-center justify-center px-6 py-3 rounded-md border border-outline bg-surface text-deep-navy font-label text-label-lg hover:border-ocean-blue hover:bg-surface-light transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ocean-blue"
              >
                <span>Quay lại trang chủ</span>
              </Link>
            </div>
          </div>

          {/* Right Column: Tour & Cost Summary */}
          <aside className="lg:col-span-5 bg-surface-light rounded-lg p-6 md:p-8 border border-outline flex flex-col gap-6">
            <h2 className="font-title text-title-lg text-deep-navy">
              Tóm tắt hành trình
            </h2>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-4 pb-5 border-b border-outline">
              <div className="relative w-full sm:w-36 lg:w-full aspect-[16/10] rounded-md overflow-hidden shrink-0 bg-surface">
                <SmoothImage
                  src={tour.image}
                  alt={tour.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 144px, 460px"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col gap-2">
                <span className="text-label-sm font-label text-ocean-blue font-semibold uppercase tracking-wider">
                  Mã tour: {tour.code}
                </span>
                <h3 className="font-title text-title-md text-deep-navy">
                  <Link
                    href={`/tour/${tour.slug}`}
                    className="hover:text-ocean-blue transition-colors"
                  >
                    {tour.title}
                  </Link>
                </h3>
                <ul className="flex flex-col gap-1.5 text-body-sm text-on-surface-muted">
                  <li className="flex items-center gap-2">
                    <Calendar
                      className="w-4 h-4 text-ocean-blue shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      Khởi hành:{" "}
                      <strong className="text-deep-navy font-medium tabular-nums">
                        {departureDate}
                      </strong>
                    </span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Clock
                      className="w-4 h-4 text-ocean-blue shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      Thời lượng:{" "}
                      <strong className="text-deep-navy font-medium">
                        {tour.durationFull} · {tour.departureLabel}
                      </strong>
                    </span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Users
                      className="w-4 h-4 text-ocean-blue shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      Hành khách:{" "}
                      <strong className="text-deep-navy font-medium">
                        {adultsLabel}, {childrenLabel}
                      </strong>
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="flex flex-col gap-3 text-body-sm">
              <div className="flex items-center justify-between gap-4">
                <span className="text-on-surface-muted">Đơn giá mỗi khách</span>
                <span className="font-medium text-deep-navy tabular-nums">
                  {formatVND(unitPrice)}
                </span>
              </div>
              {tour.discountBadge && (
                <div className="flex items-center justify-between gap-4">
                  <span className="text-on-surface-muted">Ưu đãi đặt sớm</span>
                  <span className="font-medium text-ocean-blue">
                    Đã áp dụng {tour.discountBadge.replace("Ưu đãi ", "")}
                  </span>
                </div>
              )}
              <div className="pt-3 border-t border-outline flex items-baseline justify-between gap-4">
                <span className="font-title text-title-md text-deep-navy">
                  Tổng tạm tính
                </span>
                <span className="font-headline text-headline-md text-deep-navy tabular-nums">
                  {formatVND(totalEstimated)}
                </span>
              </div>
              <p className="font-body text-body-sm text-on-surface-muted">
                Giá trọn gói đã bao gồm vé máy bay khứ hồi, khách sạn 4 sao, vé
                tham quan và bảo hiểm du lịch.
              </p>
            </div>

            <div className="pt-4 border-t border-outline flex items-center justify-between gap-4 text-body-sm">
              <span className="text-on-surface-muted">
                Cần thay đổi thông tin?
              </span>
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
    </>
  );
}
