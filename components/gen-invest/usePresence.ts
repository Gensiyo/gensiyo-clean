// src/components/gen-invest/usePresence.ts
"use client";

import { useEffect, useState } from "react";
import { isPresenceActive, onPresenceChange } from "@/lib/decision/cockpitBus";

export function usePresence() {
  const [active, setActive] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
    setActive(isPresenceActive());

    return onPresenceChange(() => {
      setActive(isPresenceActive());
    });
  }, []);

  return { active: hydrated ? active : false, hydrated };
}

