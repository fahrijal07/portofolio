"use client";

import { useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { useMediaQuery } from "@/hooks/useMediaQuery";

type Props = {
  open: boolean;
  onClose: () => void;
  labelledBy: string;
  returnFocusRef?: RefObject<HTMLElement | null>;
  children: ReactNode;
};

/**
 * Dialog Liquid Glass: kartu di tengah pada desktop, bottom sheet yang bisa
 * ditarik ke bawah pada mobile. Dirender lewat portal agar tidak terpengaruh
 * transform leluhur.
 */
export function Sheet({ open, onClose, labelledBy, returnFocusRef, children }: Props) {
  const [mounted, setMounted] = useState(false);
  const isMobile = useMediaQuery("(max-width: 640px)");
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    html.classList.add("no-scroll");
    const trigger = returnFocusRef?.current;

    const focusables = () =>
      Array.from(
        boxRef.current?.querySelectorAll<HTMLElement>("button, a[href], [tabindex]:not([tabindex='-1'])") ?? [],
      );
    requestAnimationFrame(() => focusables()[0]?.focus());

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab") {
        const els = focusables();
        if (!els.length) return;
        const first = els[0];
        const last = els[els.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      html.classList.remove("no-scroll");
      trigger?.focus();
    };
  }, [open, onClose, returnFocusRef]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={(e) => e.target === e.currentTarget && onClose()}
        >
          <motion.div
            ref={boxRef}
            className="modal-box glass"
            role="dialog"
            aria-modal="true"
            aria-labelledby={labelledBy}
            initial={isMobile ? { y: "100%" } : { opacity: 0, scale: 0.86, y: 24, filter: "blur(10px)" }}
            animate={isMobile ? { y: 0 } : { opacity: 1, scale: 1, y: 0, filter: "blur(0px)" }}
            exit={isMobile ? { y: "100%" } : { opacity: 0, scale: 0.92, y: 12, filter: "blur(8px)" }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            drag={isMobile ? "y" : false}
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.6 }}
            onDragEnd={(_, info) => {
              if (info.offset.y > 110 || info.velocity.y > 600) onClose();
            }}
          >
            {isMobile && <span className="sheet-grabber" aria-hidden="true" />}
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
