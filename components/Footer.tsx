import Link from "next/link";
import Image from "next/image";
import { Camera, Globe, PlayCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-deep-navy text-on-deep-navy pt-14 pb-8">
      <div className="max-w-[1320px] mx-auto px-5 md:px-8 lg:px-12 flex flex-col gap-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="flex flex-col gap-4">
            <Link href="/" className="inline-flex items-center gap-2.5 w-fit">
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-ocean-blue text-on-ocean-blue shrink-0">
                <Image
                  src="/images/haiau-logo.svg"
                  alt="Logo Hải Âu Travel"
                  width={24}
                  height={24}
                  className="w-6 h-6"
                  referrerPolicy="no-referrer"
                />
              </span>
              <span className="font-title text-title-md text-on-deep-navy">
                Hải Âu Travel
              </span>
            </Link>
            <p className="font-body text-body-sm text-on-deep-navy/85 text-pretty">
              Công ty TNHH Du lịch Hải Âu Việt Nam. Đồng hành cùng hàng ngàn gia đình Việt trên mọi hành trình trong nước và quốc tế.
            </p>
            <ul className="flex flex-col gap-1 text-body-sm text-on-deep-navy/90">
              <li>128 Nguyễn Huệ, Quận 1, TP. Hồ Chí Minh</li>
              <li className="tabular-nums">
                Hotline:{" "}
                <a href="tel:1900xxxxxx" className="hover:underline">
                  1900 xxxxxx
                </a>
              </li>
              <li>
                Email:{" "}
                <a href="mailto:lienhe@nklamweb.com" className="hover:underline">
                  lienhe@nklamweb.com
                </a>
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="font-title text-title-md text-on-deep-navy">Danh mục tour</h3>
            <ul className="flex flex-col gap-2 text-body-sm text-on-deep-navy/85">
              <li>
                <Link
                  href="/tour?region=domestic"
                  className="hover:text-on-deep-navy transition-colors"
                >
                  Tour trong nước
                </Link>
              </li>
              <li>
                <Link
                  href="/tour?region=international"
                  className="hover:text-on-deep-navy transition-colors"
                >
                  Tour nước ngoài
                </Link>
              </li>
              <li>
                <Link href="/cam-nang" className="hover:text-on-deep-navy transition-colors">
                  Cẩm nang du lịch
                </Link>
              </li>
              <li>
                <Link href="/gioi-thieu" className="hover:text-on-deep-navy transition-colors">
                  Về Hải Âu Travel
                </Link>
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="font-title text-title-md text-on-deep-navy">
              Thông tin &amp; Chính sách
            </h3>
            <ul className="flex flex-col gap-2 text-body-sm text-on-deep-navy/85">
              <li>
                <Link
                  href="/tour/da-nang-hoi-an-ba-na-hills#hoan-huy"
                  className="hover:text-on-deep-navy transition-colors"
                >
                  Chính sách hoàn hủy
                </Link>
              </li>
              <li>
                <Link href="/lien-he" className="hover:text-on-deep-navy transition-colors">
                  Liên hệ tư vấn
                </Link>
              </li>
              <li>
                <Link
                  href="/lien-he#cau-hoi"
                  className="hover:text-on-deep-navy transition-colors"
                >
                  Câu hỏi thường gặp
                </Link>
              </li>
              <li>
                <Link
                  href="/tour/da-nang-hoi-an-ba-na-hills#booking-form"
                  className="hover:text-on-deep-navy transition-colors"
                >
                  Đặt giữ chỗ trực tuyến
                </Link>
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="font-title text-title-md text-on-deep-navy">
              Kết nối với chúng tôi
            </h3>
            <div className="flex items-center gap-2.5">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook Hải Âu Travel"
                className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-ocean-blue text-on-ocean-blue hover:opacity-90 transition-opacity"
              >
                <Globe className="w-[18px] h-[18px]" aria-hidden="true" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram Hải Âu Travel"
                className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-ocean-blue text-on-ocean-blue hover:opacity-90 transition-opacity"
              >
                <Camera className="w-[18px] h-[18px]" aria-hidden="true" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube Hải Âu Travel"
                className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-ocean-blue text-on-ocean-blue hover:opacity-90 transition-opacity"
              >
                <PlayCircle className="w-[18px] h-[18px]" aria-hidden="true" />
              </a>
            </div>
            <p className="font-body text-body-sm text-on-deep-navy/80 text-pretty">
              Giấy phép kinh doanh lữ hành quốc tế số: 79-1024/2026/TCDL-GP LHQT
            </p>
          </div>
        </div>

        <div className="pt-6 border-t border-on-deep-navy/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-body-sm text-on-deep-navy/75">
          <span>
            © 2026 Hải Âu Travel. Bản quyền thuộc về Công ty TNHH Du lịch Hải Âu Việt Nam.
          </span>
          <span className="tabular-nums">Hotline hỗ trợ 24/7: 1900 xxxxxx</span>
        </div>
      </div>
    </footer>
  );
}
