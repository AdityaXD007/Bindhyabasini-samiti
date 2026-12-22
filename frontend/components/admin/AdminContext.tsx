"use client";

import { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import { INITIAL_MESSAGES, type AdminLang } from "@/lib/admin-mock-data";

interface ToastItem {
  id: number;
  message: string;
  tone: "success" | "info" | "warning";
}

interface AdminContextValue {
  lang: AdminLang;
  setLang: (lang: AdminLang) => void;
  t: (en: string, ne: string) => string;
  unreadCount: number;
  setUnreadCount: (count: number) => void;
  notify: (message: string, tone?: "success" | "info" | "warning") => void;
}

const AdminContext = createContext<AdminContextValue | null>(null);

export function AdminProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<AdminLang>("en");
  const [unreadCount, setUnreadCount] = useState<number>(
    () => INITIAL_MESSAGES.filter((m) => !m.is_read).length,
  );
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const t = useCallback((en: string, ne: string) => (lang === "ne" ? ne : en), [lang]);

  const notify = useCallback((message: string, tone: "success" | "info" | "warning" = "success") => {
    const id = Date.now() + Math.floor(Math.random() * 1000);
    setToasts((prev) => [...prev, { id, message, tone }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 3200);
  }, []);

  return (
    <AdminContext.Provider value={{ lang, setLang, t, unreadCount, setUnreadCount, notify }}>
      {children}

      {/* Floating toast notifications */}
      <div
        aria-live="polite"
        className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm pointer-events-none"
      >
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`pointer-events-auto rounded-lg border px-4 py-3 text-sm font-medium shadow-lg backdrop-blur-xs transition-all ${
              toast.tone === "success"
                ? "border-emerald-300 bg-emerald-50 text-emerald-950"
                : toast.tone === "warning"
                  ? "border-amber-300 bg-amber-50 text-amber-950"
                  : "border-border bg-surface text-ink"
            }`}
          >
            {toast.message}
          </div>
        ))}
      </div>
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  const ctx = useContext(AdminContext);
  if (!ctx) {
    throw new Error("useAdmin must be used inside AdminProvider");
  }
  return ctx;
}
