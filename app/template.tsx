"use client";

import { useEffect } from "react";
import { motion } from "motion/react";

let hasHydratedOnce = false;

export default function Template({ children }: { children: React.ReactNode }) {
  const shouldAnimateEntrance = hasHydratedOnce;

  useEffect(() => {
    hasHydratedOnce = true;
  }, []);

  return (
    <motion.div
      initial={shouldAnimateEntrance ? { opacity: 0, y: 6 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
      className="flex-1 flex flex-col"
    >
      {children}
    </motion.div>
  );
}
