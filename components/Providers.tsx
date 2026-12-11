"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { Icon } from "./icons";

type ToastTone = "success" | "error";
type ToastState = { id: number; message: string; tone: ToastTone } | null;

type AppContextValue = {
  splashDone: boolean;
  finishSplash: () => void;
  toast: (message: string, tone?: ToastTone) => void;
};

const AppContext = createContext<AppContextValue | null>(null);

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp harus dipakai di dalam <Providers>");
  return ctx;
}

export function Providers({ children }: { children: ReactNode }) {
  const [splashDone, setSplashDone] = useState(false);
  const [toastState, setToastState] = useState<ToastState>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const finishSplash = useCallback(() => setSplashDone(true), []);

  const toast = useCallback((message: string, tone: ToastTone = "success") => {
    clearTimeout(timer.current);
    setToastState({ id: Date.now(), message, tone });
    timer.current = setTimeout(() => setToastState(null), 3200);
  }, []);

  useEffect(() => () => clearTimeout(timer.current), []);

  const value = useMemo(() => ({ splashDone, finishSplash, toast }), [splashDone, finishSplash, toast]);

  return (
    <MotionConfig reducedMotion="user">
      <AppContext.Provider value={value}>
        {children}

        {/* Toast bergaya Dynamic Island */}
        <div className="toast-layer" role="status" aria-live="polite">
          <AnimatePresence>
            {toastState && (
              <motion.div
                key={toastState.id}
                className={`toast glass toast-${toastState.tone}`}
                initial={{ opacity: 0, y: -28, scale: 0.4, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -18, scale: 0.6, filter: "blur(8px)" }}
                transition={{ type: "spring", stiffness: 380, damping: 26, mass: 0.8 }}
              >
                <span className="toast-icon">
                  <Icon name={toastState.tone === "success" ? "check" : "alert"} size={16} strokeWidth={2.4} />
                </span>
                <span>{toastState.message}</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </AppContext.Provider>
    </MotionConfig>
  );
}
