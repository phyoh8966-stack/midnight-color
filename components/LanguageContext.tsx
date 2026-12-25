"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import { Globe } from "lucide-react";

export type Language = "mm" | "en";

interface LanguageContextType {
  lang: Language;
  toggleLang: () => void;
}

const LanguageContext = createContext<LanguageContextType>({
  lang: "mm",
  toggleLang: () => {},
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>("mm");

  const toggleLang = () => {
    setLang((prev) => (prev === "mm" ? "en" : "mm"));
  };

  return (
    <LanguageContext.Provider value={{ lang, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}

export function LanguageToggleButton() {
  const { lang, toggleLang } = useLanguage();

  return (
    <button
      type="button"
      onClick={toggleLang}
      aria-label="Switch language between Myanmar and English"
      className="fixed right-4 top-4 z-50 inline-flex items-center gap-1.5 rounded-full border border-[#C0CAD8]/75 bg-[#0E1728]/90 px-3.5 py-1.5 text-xs font-semibold shadow-[0_8px_24px_rgba(0,0,0,0.45)] backdrop-blur-md transition hover:scale-105 hover:border-white active:scale-95"
    >
      <Globe className="h-3.5 w-3.5 text-[#D6E0EE]" />
      <span className={lang === "mm" ? "font-bold text-white" : "font-normal text-[#94A3B8]"}>
        မြန်မာ
      </span>
      <span className="text-[#C0CAD8]/50">|</span>
      <span className={lang === "en" ? "font-bold text-white" : "font-normal text-[#94A3B8]"}>
        EN
      </span>
    </button>
  );
}
