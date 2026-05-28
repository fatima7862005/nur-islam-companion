import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type AppLanguage = "en" | "hi";

interface LangCtx {
  lang: AppLanguage;
  setLang: (l: AppLanguage) => void;
}

const Ctx = createContext<LangCtx | null>(null);
const KEY = "nur:lang";

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<AppLanguage>("en");

  useEffect(() => {
    try {
      const v = localStorage.getItem(KEY);
      if (v === "en" || v === "hi") setLangState(v);
    } catch { /* ignore */ }
  }, []);

  const value = useMemo<LangCtx>(
    () => ({
      lang,
      setLang: (l) => {
        setLangState(l);
        try { localStorage.setItem(KEY, l); } catch { /* ignore */ }
      },
    }),
    [lang],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useLanguage() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}

export const LANG_LABEL: Record<AppLanguage, string> = { en: "English", hi: "हिन्दी" };
