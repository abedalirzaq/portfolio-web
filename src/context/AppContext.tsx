"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import type { BilingualText, Lang } from "@/data/portfolio";

type Theme = "light" | "dark";

interface AppContextValue {
  lang: Lang;
  theme: Theme;
  toggleLang: () => void;
  toggleTheme: () => void;
  t: (text: BilingualText) => string;
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");
  const [theme, setTheme] = useState<Theme>("light");
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const savedLang = window.localStorage.getItem("arm_lang") as Lang | null;
      if (savedLang === "ar" || savedLang === "en") {
        setLang(savedLang);
      }
      setTheme("light");
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === "ar" ? "rtl" : "ltr";
    root.setAttribute("data-theme", theme);
    window.localStorage.setItem("arm_lang", lang);
    window.localStorage.setItem("arm_theme", theme);
  }, [lang, theme]);

  const toggleLang = useCallback(() => {
    setLang((prev) => (prev === "en" ? "ar" : "en"));
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  }, []);

  const t = useCallback(
    (text: BilingualText) => {
      return text[lang];
    },
    [lang]
  );

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 2400);
  }, []);

  return (
    <AppContext.Provider
      value={{ lang, theme, toggleLang, toggleTheme, t, toastMessage, showToast }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useApp must be used inside AppProvider");
  }
  return ctx;
}
