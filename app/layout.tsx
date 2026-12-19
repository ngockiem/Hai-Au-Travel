import type { Metadata, Viewport } from "next";
import { Be_Vietnam_Pro } from "next/font/google";
import "./globals.css";
import DemoNotice from "@/components/DemoNotice";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingDock from "@/components/FloatingDock";
import MotionProvider from "@/components/MotionProvider";

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["vietnamese", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-be-vietnam-pro",
  display: "swap",
  preload: true,
  adjustFontFallback: true,
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#173B4D",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://haiau-travel.nklamweb.com"),
  title: {
    default: "Trang chủ | Hải Âu Travel",
    template: "%s | Hải Âu Travel",
  },
  description:
    "Hải Âu Travel — Lịch trình du lịch trong nước và quốc tế chọn lọc cho gia đình và nhóm bạn. Khởi hành thuận tiện, giá trọn gói minh bạch, đồng hành 24/7.",
  openGraph: {
    type: "website",
    locale: "vi_VN",
    url: "https://haiau-travel.nklamweb.com",
    siteName: "Hải Âu Travel",
    title: "Hải Âu Travel — Hành trình của bạn bắt đầu từ đây",
    description:
      "Lịch trình chọn lọc cho gia đình và nhóm bạn — khởi hành thuận tiện, giá trọn gói minh bạch.",
    images: [
      {
        url: "/images/hero_vietnam_bay_3x.webp",
        width: 1600,
        height: 893,
        alt: "Vịnh biển Việt Nam — Hải Âu Travel",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hải Âu Travel — Hành trình của bạn bắt đầu từ đây",
    description:
      "Lịch trình du lịch chọn lọc cho gia đình và nhóm bạn — khởi hành thuận tiện, giá trọn gói minh bạch.",
    images: ["/images/hero_vietnam_bay_3x.webp"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={beVietnamPro.variable}>
      <body className="bg-surface text-on-surface font-body antialiased min-h-screen flex flex-col overflow-x-clip">
        <MotionProvider>
          <DemoNotice />
          <Header />
          <main id="top" className="flex-1 flex flex-col">
            {children}
          </main>
          <Footer />
          <FloatingDock />
        </MotionProvider>
      </body>
    </html>
  );
}
