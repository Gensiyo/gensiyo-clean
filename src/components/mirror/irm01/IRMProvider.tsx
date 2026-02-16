"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { deriveAll, emptyInputs, type IRM01Inputs, type IRM01Derived, type Lang } from "@/lib/irm01";

type Ctx = {
  locale: Lang;
  setLocale: (l: Lang) => void;
  inputs: IRM01Inputs;
  setInputs: React.Dispatch<React.SetStateAction<IRM01Inputs>>;
  derived: IRM01Derived;
  reset: () => void;
};

const IRMCtx = createContext<Ctx | null>(null);

const STORAGE_KEY = "gensiyo:irm01:v1";

export function IRMProvider({ initialLocale, children }: { initialLocale: Lang; children: React.ReactNode }) {
  const [locale, setLocale] = useState<Lang>(initialLocale);
  const [inputs, setInputs] = useState<IRM01Inputs>(() => emptyInputs());

  // hydrate from localStorage
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed?.inputs) setInputs(parsed.inputs);
      if (parsed?.locale) setLocale(parsed.locale);
    } catch {}
  }, []);

  // persist
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ locale, inputs }));
    } catch {}
  }, [locale, inputs]);

  const derived = useMemo(() => deriveAll(inputs), [inputs]);

  const reset = () => {
    setInputs(emptyInputs());
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {}
  };

  const value: Ctx = { locale, setLocale, inputs, setInputs, derived, reset };
  return <IRMCtx.Provider value={value}>{children}</IRMCtx.Provider>;
}

export function useIRM() {
  const ctx = useContext(IRMCtx);
  if (!ctx) throw new Error("useIRM must be used inside IRMProvider");
  return ctx;
}

