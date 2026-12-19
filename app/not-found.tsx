import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <section className="py-20 sm:py-28 bg-surface">
      <div className="max-w-xl mx-auto px-4 sm:px-6 text-center">
        <div className="w-14 h-14 rounded-full bg-soft-aqua text-deep-navy flex items-center justify-center mx-auto mb-6">
          <Compass className="w-7 h-7" aria-hidden="true" />
        </div>
        <p className="text-label-sm uppercase tracking-wider text-ocean-blue font-semibold">
          404 · Không tìm thấy trang
        </p>
        <h1 className="mt-2 text-headline-lg-mobile sm:text-headline-lg text-deep-navy">
          Hành trình bạn tìm không tồn tại
        </h1>
        <p className="mt-3 text-body-md text-on-surface-muted">
          Liên kết có thể đã thay đổi hoặc tour đã kết thúc lịch khởi hành. Bạn
          có thể quay về trang chủ hoặc xem các tour đang mở bán.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-deep-navy text-on-deep-navy text-label-md font-semibold hover:bg-ocean-blue transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Về trang chủ
          </Link>
          <Link
            href="/tour"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-outline text-deep-navy text-label-md font-semibold hover:border-ocean-blue hover:text-ocean-blue transition-colors"
          >
            Xem danh sách tour
          </Link>
        </div>
      </div>
    </section>
  );
}
