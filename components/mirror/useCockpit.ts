"use client";

import { useState, useEffect } from "react";
import { readCockpit, onCockpitChange, getCompleteness } from "@/lib/decision/cockpitBus";
import type { CockpitState } from "@/lib/decision/cockpitBus";

export function useCockpit() {
  const [state, setState] = useState<CockpitState | null>(null);
  const [completeness, setCompleteness] = useState({ completed: 0, total: 4 });

  useEffect(() => {
    // Initial load
    try {
      const cockpit = readCockpit();
      setState(cockpit);
      
      const comp = getCompleteness();
      setCompleteness(comp);
    } catch (error) {
      console.error("Error reading cockpit:", error);
      setState({
        modules: {},
        context: {},
        ts: Date.now(),
      });
      setCompleteness({ completed: 0, total: 4 });
    }

    // Subscribe to changes
    const unsubscribe = onCockpitChange((newState) => {
      setState(newState);
      const comp = getCompleteness();
      setCompleteness(comp);
    });

    return () => {
      unsubscribe();
    };
  }, []);

  return {
    state,
    completeness,
  };
}
