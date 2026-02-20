// src/components/gen-invest/useInvest.ts
"use client";

import { useEffect, useState } from "react";
import {
  defaultInvestState,
  readInvestState,
  onInvestChange,
  type InvestState,
} from "@/lib/gen-invest/storage";

export function useInvest() {
  const [state, setState] = useState<InvestState>(() => defaultInvestState());
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setState(readInvestState());
    setHydrated(true);
    return onInvestChange(() => setState(readInvestState()));
  }, []);

  return { state, hydrated };
}

