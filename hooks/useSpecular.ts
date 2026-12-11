"use client";

import { useMemo, type PointerEvent } from "react";

/**
 * Efek "specular highlight" Liquid Glass: cahaya mengikuti posisi pointer.
 * Hanya mengubah CSS variable (--mx, --my, --spec), jadi tidak memicu re-render.
 */
export function useSpecular() {
  return useMemo(
    () => ({
      onPointerMove: (e: PointerEvent<HTMLElement>) => {
        const el = e.currentTarget;
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${e.clientX - r.left}px`);
        el.style.setProperty("--my", `${e.clientY - r.top}px`);
        el.style.setProperty("--spec", "1");
      },
      onPointerLeave: (e: PointerEvent<HTMLElement>) => {
        e.currentTarget.style.setProperty("--spec", "0");
      },
      onPointerUp: (e: PointerEvent<HTMLElement>) => {
        if (e.pointerType !== "mouse") e.currentTarget.style.setProperty("--spec", "0");
      },
    }),
    [],
  );
}
