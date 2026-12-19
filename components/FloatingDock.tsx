"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUp, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export default function FloatingDock() {
  const pathname = usePathname() || "/";
  const [showTop, setShowTop] = useState(false);

  const isTourDetail = pathname.startsWith("/tour/") && pathname !== "/tour/";

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 280);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div
      aria-label="Tiện ích nhanh"
      className={cn(
        "fixed right-4 sm:right-6 z-40 flex flex-col items-end gap-2.5",
        isTourDetail ? "bottom-24 lg:bottom-6" : "bottom-6"
      )}
    >
      <a
        href="https://zalo.me/1900xxxxxx"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat Zalo tư vấn Hải Âu Travel"
        className="inline-flex items-center gap-2 h-11 px-4 rounded-full bg-ocean-blue text-on-ocean-blue shadow-lg hover:bg-deep-navy hover:-translate-y-0.5 active:translate-y-0 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-navy"
      >
        <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span className="font-label text-label-md font-semibold">Zalo</span>
      </a>

      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.88, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.88, y: 8 }}
            transition={{ duration: 0.2 }}
            onClick={handleScrollTop}
            aria-label="Lên đầu trang"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface text-deep-navy border border-outline shadow-lg hover:border-ocean-blue hover:text-ocean-blue hover:-translate-y-0.5 active:translate-y-0 transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ocean-blue"
          >
            <ArrowUp className="w-5 h-5" aria-hidden="true" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
