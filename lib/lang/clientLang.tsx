"use client";
// src/lib/lang/clientLang.tsx

import React, { createContext, useContext, useState, useEffect } from "react";
import { Lang, isValidLang, DEFAULT_LANG } from "./index";
export type { Lang };

interface LangContextValue {
  lang: Lang;
  setLang: (l: Lang) => void;
}

const LangContext = createContext<LangContextValue>({
  lang: DEFAULT_LANG,
  setLang: () => {},
});

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>(DEFAULT_LANG);

  useEffect(() => {
    const stored = localStorage.getItem("gensiyo_lang");
    if (isValidLang(stored)) setLangState(stored);
  }, []);

  const setLang = (l: Lang) => {
    setLangState(l);
    localStorage.setItem("gensiyo_lang", l);
    document.cookie = `lang=${l}; path=/; max-age=31536000`;
  };

  return (
    <LangContext.Provider value={{ lang, setLang }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang(): LangContextValue {
  return useContext(LangContext);
}

