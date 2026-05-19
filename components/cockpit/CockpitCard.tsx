"use client";

import * as React from "react";
import { useRouter } from "next/navigation";

type Props = {
  title: string;
  subtitle?: string;
  href?: string;
  onOpen?: () => void;
  right?: React.ReactNode;
  children?: React.ReactNode;
};

export function CockpitCard({
  title,
  subtitle,
  href,
  onOpen,
  right,
  children,
}: Props) {
  const router = useRouter();
  const clickable = Boolean(href || onOpen);

  const open = () => {
    try {
      onOpen?.();
    } finally {
      if (href) router.push(href);
    }
  };

  return (
    <div
      role={clickable ? "button" : undefined}
      tabIndex={clickable ? 0 : -1}
      onClick={clickable ? open : undefined}
      onKeyDown={
        clickable
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") open();
            }
          : undefined
      }
      className={[
        "rounded-2xl border border-white/10 bg-black/30 p-4",
        clickable
          ? "cursor-pointer hover:bg-black/50 hover:border-white/20 transition"
          : "opacity-90",
        "focus:outline-none focus:ring-2 focus:ring-white/20",
      ].join(" ")}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="font-semibold truncate">{title}</div>
          {subtitle ? (
            <div className="text-xs text-white/60 truncate">{subtitle}</div>
          ) : null}
        </div>
        {right ? <div className="text-xs text-white/60">{right}</div> : null}
      </div>

      {children ? (
        <div className="mt-3 text-sm text-white/80">{children}</div>
      ) : null}
    </div>
  );
}

