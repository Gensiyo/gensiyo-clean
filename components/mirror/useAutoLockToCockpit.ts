"use client";

import { useEffect } from "react";
import { upsertModule, upsertContext, appendHomework } from "@/lib/decision/cockpitBus";

type AutoLockOptions = {
  // 是否生成 homework（默认 false）
  homework?: boolean;

  // homework 的 dueDays（默认 7）
  dueDays?: number;

  // 自定义 homework kind
  homeworkKind?: string;

  // 是否强制 locked（默认 true）
  locked?: boolean;
};

/**
 * ✅ 一次性封装：
 * - state.modules[modKey] 记录模块状态（locked/updatedAt/payload）
 * - state.mirror[`${modKey}_last`] 记录“最后一次结果”（ts + payload）
 * - optional: homework
 */
export function useAutoLockToCockpit(params: {
  modKey: string; // "irm01" | "irm02" | ...
  mirrorLastKey?: string; // 默认 `${modKey}_last`
  payload: any;
  options?: AutoLockOptions;
}) {
  const { modKey, payload } = params;
  const mirrorLastKey = params.mirrorLastKey ?? `${modKey}_last`;
  const {
    homework = false,
    dueDays = 7,
    homeworkKind = `${modKey}_followup`,
    locked = true,
  } = params.options ?? {};

  useEffect(() => {
    const ts = Date.now();

    // 1) modules（用于你未来“模块仪表盘”）
    try {
      upsertModule(modKey, {
        locked,
        updatedAt: ts,
        payload,
      });
    } catch {}

    // 2) mirror last（用于 cockpit drawer / 更新时间 / payload）
    try {
      upsertContext({
        [mirrorLastKey]: {
          ts,
          locked,
          payload,
        },
      });
    } catch {}

    // 3) optional homework（用于 /sandbox/homework）
    if (homework) {
      try {
        const dueTs = ts + dueDays * 24 * 60 * 60 * 1000;
        appendHomework({
          id: `${modKey}:${ts}`, // 简单唯一
          createdTs: ts,
          dueTs,
          kind: homeworkKind,
          status: "open",
          payload: {
            modKey,
            mirrorLastKey,
            snapshotTs: ts,
            // 你可以在这里放任何“回访要问的问题”
          },
        });
      } catch {}
    }
  }, [modKey, mirrorLastKey, locked, homework, dueDays, homeworkKind, payload]);
}

