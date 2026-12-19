"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export interface CustomSelectOption {
  value: string;
  label: string;
  secondary?: string;
  secondaryClassName?: string;
}

interface CustomSelectProps {
  options: CustomSelectOption[];
  value: string;
  onChange: (value: string) => void;
  ariaLabel?: string;
  className?: string;
  triggerClassName?: string;
  menuClassName?: string;
  align?: "left" | "right";
  tabular?: boolean;
}

export default function CustomSelect({
  options,
  value,
  onChange,
  ariaLabel,
  className,
  triggerClassName,
  menuClassName,
  align = "left",
  tabular = false,
}: CustomSelectProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const listboxId = useId();

  const selected = options.find((opt) => opt.value === value) ?? options[0];

  useEffect(() => {
    if (!open) return;

    const handleOutsideClick = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className={cn("relative", className)}>
      <button
        type="button"
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        onClick={() => setOpen((prev) => !prev)}
        className={cn(
          "w-full px-3.5 py-2.5 rounded-md border border-outline bg-surface hover:border-ocean-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ocean-blue focus:border-ocean-blue flex items-center justify-between gap-2 text-left text-body-md text-on-surface transition-colors duration-150 cursor-pointer",
          triggerClassName
        )}
      >
        <span className={cn("truncate", tabular && "tabular-nums")}>
          {selected?.label ?? ""}
        </span>
        <ChevronDown
          className={cn(
            "w-4 h-4 text-on-surface-muted shrink-0 transition-transform duration-200",
            open && "rotate-180 text-ocean-blue"
          )}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            id={listboxId}
            role="listbox"
            initial={{ opacity: 0, y: -4, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.98 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              "absolute top-full mt-1.5 z-50 min-w-full bg-surface border border-outline rounded-lg shadow-lg py-1 overflow-hidden",
              align === "right" ? "right-0" : "left-0",
              menuClassName
            )}
          >
            {options.map((opt) => {
              const isSelected = opt.value === value;
              return (
                <li
                  key={opt.value}
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => {
                    onChange(opt.value);
                    setOpen(false);
                  }}
                  className={cn(
                    "px-3.5 py-2 text-body-sm cursor-pointer flex items-center justify-between gap-3 transition-colors",
                    isSelected
                      ? "bg-soft-aqua/60 text-deep-navy font-medium"
                      : "text-on-surface hover:bg-surface-light"
                  )}
                >
                  <span className={cn("truncate", tabular && "tabular-nums")}>{opt.label}</span>
                  {opt.secondary && (
                    <span
                      className={cn(
                        "text-ocean-blue font-semibold tabular-nums shrink-0",
                        opt.secondaryClassName
                      )}
                    >
                      {opt.secondary}
                    </span>
                  )}
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
