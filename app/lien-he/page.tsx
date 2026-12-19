import type { Metadata } from "next";
import ContactClient from "@/components/ContactClient";

export const metadata: Metadata = {
  title: "Liên hệ & Tư vấn",
  description:
    "Liên hệ Hải Âu Travel qua hotline 1900 xxxxxx hoặc gửi thông tin hành trình để nhận tư vấn và báo giá trọn gói trong 15 phút.",
  openGraph: {
    title: "Liên hệ & Tư vấn | Hải Âu Travel",
    description:
      "Chuyên viên Hải Âu Travel sẵn sàng tư vấn lịch trình và báo giá trọn gói trong 15 phút.",
  },
};

export default function ContactPage() {
  return <ContactClient />;
}
