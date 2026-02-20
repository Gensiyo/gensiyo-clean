"use client";

import { useEffect, useState } from "react";
import {
  defaultCockpit,
  readCockpit,
  onCockpitChange,
  type CockpitState,
} from "@/lib/mirror/cockpitStorage";

export function useCockpit() {
  // ✅ 首屏永远是完整结构
  const [state, setState] = useState<CockpitState>(() => defaultCockpit());
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    // ✅ mount 后读取 + 自动修复旧结构（readCockpit 内部会 normalize 并写回）
    setState(readCockpit());
    setHydrated(true);

    return onCockpitChange(() => {
      setState(readCockpit());
    });
  }, []);

  return { state, hydrated };
}

