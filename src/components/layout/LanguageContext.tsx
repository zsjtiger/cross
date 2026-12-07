"use client";

import React, { createContext, useContext, useEffect, useSyncExternalStore } from "react";

export type Lang = "zh" | "en";

const STORAGE_KEY = "crossnow_lang";
const listeners = new Set<() => void>();

let initialized = false;
let currentLang: Lang = "zh";

function ensureClientLangInitialized() {
  if (initialized || typeof window === "undefined") return;
  initialized = true;
  try {
    const params = new URLSearchParams(window.location.search);
    const queryLang = params.get("lang");
    if (queryLang === "en" || queryLang === "zh") {
      currentLang = queryLang;
      window.localStorage.setItem(STORAGE_KEY, queryLang);
      return;
    }
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "en" || stored === "zh") {
      currentLang = stored;
    }
  } catch {
    // Ignore storage access errors in restricted browsers
  }
}

function subscribe(callback: () => void) {
  listeners.add(callback);
  if (typeof window !== "undefined") {
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY && (e.newValue === "zh" || e.newValue === "en")) {
        currentLang = e.newValue;
        listeners.forEach((fn) => fn());
      }
    };
    window.addEventListener("storage", onStorage);
    return () => {
      listeners.delete(callback);
      window.removeEventListener("storage", onStorage);
    };
  }
  return () => {
    listeners.delete(callback);
  };
}

function getLanguageSnapshot(): Lang {
  ensureClientLangInitialized();
  return currentLang;
}

function getServerLanguageSnapshot(): Lang {
  return "zh";
}

export function setGlobalLanguage(next: Lang) {
  initialized = true;
  if (currentLang === next) return;
  currentLang = next;
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage write errors
    }
  }
  listeners.forEach((fn) => fn());
}

interface LanguageContextValue {
  lang: Lang;
  isEn: boolean;
  setLang: (next: Lang) => void;
  toggleLang: () => void;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "zh",
  isEn: false,
  setLang: setGlobalLanguage,
  toggleLang: () => setGlobalLanguage("en"),
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const lang = useSyncExternalStore(
    subscribe,
    getLanguageSnapshot,
    getServerLanguageSnapshot
  );

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = lang === "en" ? "en" : "zh-CN";
    }
  }, [lang]);

  const value: LanguageContextValue = {
    lang,
    isEn: lang === "en",
    setLang: setGlobalLanguage,
    toggleLang: () => setGlobalLanguage(lang === "zh" ? "en" : "zh"),
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
