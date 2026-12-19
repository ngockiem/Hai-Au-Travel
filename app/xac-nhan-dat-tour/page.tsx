import { Suspense } from "react";
import type { Metadata } from "next";
import BookingConfirmationClient from "@/components/BookingConfirmationClient";

export const metadata: Metadata = {
  title: "Xác nhận đặt giữ chỗ",
  description:
    "Thông tin xác nhận giữ chỗ tour tại Hải Âu Travel và hướng dẫn các bước tiếp theo.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function BookingConfirmationPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center text-body-md text-on-surface-muted">
          Đang tải thông tin xác nhận đặt tour...
        </div>
      }
    >
      <BookingConfirmationClient />
    </Suspense>
  );
}
