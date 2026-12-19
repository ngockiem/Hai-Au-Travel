"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  BookOpen,
  ChevronRight,
  Compass,
  Headphones,
  Home,
  Info,
  Menu,
  Phone,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/", label: "Trang chủ", icon: Home, match: (p: string) => p === "/" },
  {
    href: "/tour",
    label: "Tour du lịch",
    icon: Compass,
    match: (p: string) => p.startsWith("/tour") || p.startsWith("/xac-nhan-dat-tour"),
  },
  {
    href: "/cam-nang",
    label: "Cẩm nang",
    icon: BookOpen,
    match: (p: string) => p.startsWith("/cam-nang"),
  },
  {
    href: "/gioi-thieu",
    label: "Giới thiệu",
    icon: Info,
    match: (p: string) => p.startsWith("/gioi-thieu"),
  },
  {
    href: "/lien-he",
    label: "Liên hệ",
    icon: Headphones,
    match: (p: string) => p.startsWith("/lien-he"),
  },
];

export default function Header() {
  const pathname = usePathname() || "/";
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 z-50 bg-surface/95 backdrop-blur-md border-b border-outline">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-5 md:px-8 lg:px-12 h-16 flex items-center justify-between gap-3 sm:gap-6">
        <Link
          href="/"
          className="flex items-center gap-2.5 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ocean-blue rounded-md"
        >
          <span className="relative inline-flex items-center justify-center w-9 h-9 rounded-md bg-deep-navy shrink-0">
            <Image
              src="/images/haiau-logo.svg"
              alt="Logo Hải Âu Travel"
              width={24}
              height={24}
              className="w-6 h-6"
              referrerPolicy="no-referrer"
              priority
            />
          </span>
          <span className="font-title text-title-md text-deep-navy tracking-tight whitespace-nowrap">
            Hải Âu Travel
          </span>
        </Link>

        <nav aria-label="Menu chính" className="hidden lg:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = item.match(pathname);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "font-label text-label-md whitespace-nowrap transition-colors",
                  isActive
                    ? "text-ocean-blue font-semibold"
                    : "text-on-surface hover:text-ocean-blue"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 sm:gap-5 shrink-0">
          <a
            href="tel:1900xxxxxx"
            className="hidden sm:inline-flex items-center gap-1.5 text-deep-navy hover:text-ocean-blue transition-colors whitespace-nowrap"
          >
            <Phone className="w-[17px] h-[17px] shrink-0" aria-hidden="true" />
            <span className="font-label text-label-md font-semibold tabular-nums">
              1900 xxxxxx
            </span>
          </a>

          <Link
            href="/tour/da-nang-hoi-an-ba-na-hills#booking-form"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2 rounded-md bg-warm-coral text-on-warm-coral font-label text-label-md font-semibold hover:brightness-95 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-navy transition-all whitespace-nowrap"
          >
            Đặt tour
          </Link>

          <button
            type="button"
            aria-label={mobileMenuOpen ? "Đóng menu điều hướng" : "Mở menu điều hướng"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className={cn(
              "lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border text-deep-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ocean-blue transition-colors duration-150 cursor-pointer shrink-0",
              mobileMenuOpen
                ? "bg-soft-aqua border-ocean-blue"
                : "bg-surface border-outline hover:bg-surface-light"
            )}
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Backdrop & Animated Panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              key="mobile-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-x-0 top-16 bottom-0 z-40 bg-deep-navy/35 backdrop-blur-[2px] lg:hidden"
              aria-hidden="true"
            />
            <motion.div
              key="mobile-panel"
              id="mobile-menu"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-0 top-full z-50 lg:hidden bg-surface border-b border-outline rounded-b-2xl shadow-2xl overflow-hidden"
            >
              <nav aria-label="Menu di động" className="px-5 pt-4 pb-5 flex flex-col gap-1.5">
                <div className="px-1 pb-1">
                  <span className="font-label text-label-sm uppercase tracking-wider text-on-surface-muted">
                    Khám phá cùng Hải Âu
                  </span>
                </div>

                {NAV_ITEMS.map((item, idx) => {
                  const Icon = item.icon;
                  const isActive = item.match(pathname);
                  return (
                    <motion.div
                      key={item.href}
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.22, delay: 0.03 * (idx + 1) }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={cn(
                          "flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl transition-colors",
                          isActive
                            ? "bg-soft-aqua/85 text-deep-navy font-semibold"
                            : "text-on-surface hover:bg-surface-light font-medium"
                        )}
                      >
                        <span className="inline-flex items-center gap-3">
                          <span
                            className={cn(
                              "inline-flex items-center justify-center w-8 h-8 rounded-lg shrink-0",
                              isActive
                                ? "bg-ocean-blue text-on-ocean-blue"
                                : "bg-surface-light text-ocean-blue"
                            )}
                          >
                            <Icon className="w-[17px] h-[17px]" aria-hidden="true" />
                          </span>
                          <span className="font-label text-label-lg">{item.label}</span>
                        </span>
                        <ChevronRight
                          className={cn(
                            "w-[18px] h-[18px]",
                            isActive ? "text-ocean-blue" : "text-on-surface-muted"
                          )}
                          aria-hidden="true"
                        />
                      </Link>
                    </motion.div>
                  );
                })}

                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.22, delay: 0.2 }}
                  className="pt-3 mt-1.5 border-t border-outline"
                >
                  <div className="rounded-xl bg-surface-light border border-outline p-3.5 flex items-center justify-between gap-3">
                    <a
                      href="tel:1900xxxxxx"
                      className="inline-flex items-center gap-2.5 text-deep-navy"
                    >
                      <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-surface border border-outline text-ocean-blue shrink-0">
                        <Phone className="w-[17px] h-[17px]" aria-hidden="true" />
                      </span>
                      <span className="flex flex-col">
                        <span className="font-label text-label-sm text-on-surface-muted">
                          Tư vấn 24/7
                        </span>
                        <span className="font-label text-label-lg font-semibold tabular-nums">
                          1900 xxxxxx
                        </span>
                      </span>
                    </a>
                    <Link
                      href="/tour/da-nang-hoi-an-ba-na-hills#booking-form"
                      onClick={() => setMobileMenuOpen(false)}
                      className="inline-flex items-center justify-center gap-1.5 px-4 sm:px-5 py-2.5 rounded-lg bg-warm-coral text-on-warm-coral font-label text-label-md font-semibold shadow-sm hover:brightness-95 transition-all whitespace-nowrap shrink-0"
                    >
                      <span>Đặt tour</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </motion.div>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
