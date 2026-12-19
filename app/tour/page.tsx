import { Suspense } from "react";
import type { Metadata } from "next";
import TourListingClient from "@/components/TourListingClient";

export const metadata: Metadata = {
  title: "Danh sách tour du lịch",
  description:
    "Tìm kiếm và chọn lọc các hành trình du lịch trong nước & quốc tế cùng Hải Âu Travel với lịch trình vừa nhịp và giá trọn gói minh bạch.",
};

export default function TourListingPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-[1320px] mx-auto px-5 md:px-8 lg:px-12 py-16 text-body-md text-on-surface-muted">
          Đang tải danh sách hành trình...
        </div>
      }
    >
      <TourListingClient />
    </Suspense>
  );
}
