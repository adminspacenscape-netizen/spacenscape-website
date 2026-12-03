"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { CaretDownIcon, CheckIcon } from "@/components/ui/Icons";

export type SelectOption = { value: string; label: string };

/**
 * Custom accessible dropdown matching the site's ink/paper palette and Header menu style.
 * Emits a hidden input so native FormData submissions work seamlessly.
 */
export function Select({
  id,
  name,
  options,
  defaultValue = "",
  className = "",
}: {
  id: string;
  name: string;
  options: SelectOption[];
  defaultValue?: string;
  className?: string;
}) {
  const listId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const [value, setValue] = useState(defaultValue);
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(() => Math.max(0, options.findIndex((o) => o.value === defaultValue)));

  const selected = options.find((o) => o.value === value) ?? options[0];

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("pointerdown", onPointerDown);
    return () => window.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  const selectAt = (index: number) => {
    const opt = options[index];
    if (!opt) return;
    setValue(opt.value);
    setActiveIndex(index);
    setOpen(false);
  };

  return (
    <div ref={rootRef} className={`relative ${open ? "z-30" : ""}`}>
      <input type="hidden" name={name} value={value} />
      <button
        id={id}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-activedescendant={open ? `${listId}-opt-${activeIndex}` : undefined}
        onClick={() => {
          setActiveIndex(Math.max(0, options.findIndex((o) => o.value === value)));
          setOpen((v) => !v);
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown") {
            e.preventDefault();
            if (!open) {
              setActiveIndex(Math.max(0, options.findIndex((o) => o.value === value)));
              setOpen(true);
            } else {
              setActiveIndex((i) => (i + 1) % options.length);
            }
          } else if (e.key === "ArrowUp") {
            e.preventDefault();
            if (!open) {
              setActiveIndex(Math.max(0, options.findIndex((o) => o.value === value)));
              setOpen(true);
            } else {
              setActiveIndex((i) => (i - 1 + options.length) % options.length);
            }
          } else if (e.key === "Home" && open) {
            e.preventDefault();
            setActiveIndex(0);
          } else if (e.key === "End" && open) {
            e.preventDefault();
            setActiveIndex(options.length - 1);
          } else if (e.key === "Enter" || e.key === " ") {
            if (open) {
              e.preventDefault();
              selectAt(activeIndex);
            }
          } else if (e.key === "Escape" && open) {
            e.preventDefault();
            setOpen(false);
          } else if (e.key === "Tab" && open) {
            setOpen(false);
          }
        }}
        className={`flex items-center justify-between gap-3 text-left focus:outline-none focus-visible:border-ink/40 focus-visible:ring-2 focus-visible:ring-accent/40 ${
          open ? "border-ink/35 ring-4 ring-ink/[0.06]" : ""
        } ${className}`}
      >
        <span className="truncate">{selected?.label}</span>
        <CaretDownIcon aria-hidden className={`size-4 shrink-0 text-muted transition-transform duration-300 ${open ? "rotate-180 text-ink" : ""}`} />
      </button>

      <AnimatePresence>
        {open && (
          <m.ul
            id={listId}
            role="listbox"
            data-lenis-prevent
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-x-0 top-full z-40 mt-2 max-h-72 space-y-1 overflow-y-auto rounded-2xl border border-ink/10 bg-paper p-2 text-ink shadow-[0_30px_80px_-20px_rgba(17,16,14,0.28)]"
          >
            {options.map((opt, idx) => {
              const isSelected = opt.value === value;
              const isHighlighted = idx === activeIndex;
              return (
                <li
                  key={opt.value || "__empty"}
                  id={`${listId}-opt-${idx}`}
                  role="option"
                  aria-selected={isSelected}
                  onPointerEnter={() => setActiveIndex(idx)}
                  onClick={() => selectAt(idx)}
                  className={`relative flex cursor-pointer items-center justify-between gap-4 rounded-xl py-3 pr-4 pl-5 text-sm transition-colors ${
                    isSelected
                      ? "bg-ink font-semibold text-paper"
                      : isHighlighted
                        ? "bg-paper-2 text-ink"
                        : "hover:bg-paper-2"
                  }`}
                >
                  {isSelected && <span aria-hidden className="absolute top-3 bottom-3 left-2 w-0.5 rounded-full bg-accent" />}
                  <span>{opt.label}</span>
                  {isSelected && <CheckIcon aria-hidden className="size-4 shrink-0 text-paper/80" />}
                </li>
              );
            })}
          </m.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

