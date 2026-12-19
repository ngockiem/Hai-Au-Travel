import type { Metadata } from "next";
import TravelGuideClient from "@/components/TravelGuideClient";

export const metadata: Metadata = {
  title: "Cẩm nang du lịch",
  description:
    "Kinh nghiệm du lịch thực tế, lịch trình theo mùa và ẩm thực bản địa được chia sẻ từ hướng dẫn viên Hải Âu Travel.",
  openGraph: {
    title: "Cẩm nang du lịch | Hải Âu Travel",
    description:
      "Kinh nghiệm thực tế, lịch trình theo mùa và ẩm thực bản địa từ hướng dẫn viên Hải Âu Travel.",
    images: ["/images/tour_kyoto_autumn_3x.webp"],
  },
};

export default function TravelGuidePage() {
  return <TravelGuideClient />;
}
