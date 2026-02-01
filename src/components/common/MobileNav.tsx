"use client";

import { useEffect, useMemo, useState } from "react";
import { X, Menu, ChevronDown } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslation } from "react-i18next";

type PrimaryItem = { label: string; href: string };
type DropGroup = Record<string, { label: string; desc?: string }>;

const GROUP_KEYS = ["mirror", "learn", "connect"] as const;

const getGroupKeyFromHref = (href: string): string | null => {
  if (!href || href === "/") return null;
  const seg = href.replace(/^\/+/, "").split("/")[0];
  return GROUP_KEYS.includes(seg as any) ? seg : null;
};

export default function MobileNav() {
  const { t } = useTranslation("common");
  const pathname = usePathname();

  const [open, setOpen] = useState(false);
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({});

  // 读取 i18n 数据（useMemo 保持引用稳定，避免 useMemo deps 警告）
const primaryNav = useMemo(() => {
  return (t("nav.primary", { returnObjects: true }) as PrimaryItem[]) ?? [];
}, [t]);

const dropdownAll = useMemo(() => {
  return (
    (t("nav.dropdown", { returnObjects: true }) as {
      mirror?: DropGroup;
      learn?: DropGroup;
      connect?: DropGroup;
      [k: string]: DropGroup | undefined;
    }) ?? {}
  );
}, [t]);

  // 主导航里哪些项有下拉
  const navWithMeta = useMemo(
    () =>
      primaryNav.map((item) => {
        const groupKey = getGroupKeyFromHref(item.href);
        const group = groupKey ? dropdownAll[groupKey] : undefined;
        const hasDropdown = !!group && Object.keys(group).length > 0;
        return { ...item, groupKey, group, hasDropdown };
      }),
    [primaryNav, dropdownAll]
  );

  // 路由变化时自动关闭抽屉
  useEffect(() => {
    setOpen(false);
    setOpenGroups({});
  }, [pathname]);

  // 键盘 Esc 关闭
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    if (open) document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const toggleGroup = (key?: string | null) => {
    if (!key) return;
    setOpenGroups((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="md:hidden">
      {/* Toggle button */}
      <button
        type="button"
        aria-label="Open menu"
        aria-expanded={open}
        onClick={() => setOpen(true)}
        className="inline-flex items-center justify-center rounded-xl border px-3 py-2 hover:bg-gray-50 dark:hover:bg-neutral-800"
      >
        <Menu className="w-5 h-5" />
      </button>

      {/* Overlay */}
      {open && (
        <button
          aria-label="Close menu overlay"
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/40 z-40"
        />
      )}

      {/* Drawer */}
      <aside
        className={`fixed left-0 top-0 z-50 h-full w-80 max-w-[85vw] transform bg-white dark:bg-neutral-900 shadow-xl border-r dark:border-neutral-800 transition-transform ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
      >
        {/* Header */}
        <div className="h-14 px-4 flex items-center justify-between border-b dark:border-neutral-800">
          <div className="font-semibold">Menu</div>
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
            className="inline-flex items-center justify-center rounded-xl border px-2 py-1 hover:bg-gray-50 dark:hover:bg-neutral-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <nav className="p-2 overflow-y-auto">
          {navWithMeta.map(({ label, href, groupKey, group, hasDropdown }) => {
            const expanded = !!(groupKey && openGroups[groupKey]);
            return (
              <div key={`${label}-${href}`} className="mb-1">
                <div className="flex items-center">
                  <Link
                    href={href}
                    className="flex-1 block px-3 py-2 rounded-lg hover:bg-gray-50 dark:hover:bg-neutral-800"
                  >
                    {label}
                  </Link>

                  {hasDropdown && (
                    <button
                      type="button"
                      aria-expanded={expanded}
                      aria-controls={`group-${groupKey}`}
                      onClick={() => toggleGroup(groupKey)}
                      className="ml-1 inline-flex items-center justify-center rounded-lg px-2 py-2 hover:bg-gray-50 dark:hover:bg-neutral-800"
                    >
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${expanded ? "rotate-180" : ""}`}
                      />
                    </button>
                  )}
                </div>

                {/* Dropdown list */}
                {hasDropdown && expanded && group && (
                  <div id={`group-${groupKey}`} className="mt-1 ml-2 rounded-lg border dark:border-neutral-800">
                    <div className="py-1">
                      {Object.entries(group).map(([subKey, sub]) => (
                        <Link
                          key={subKey}
                          href={`${href}/${subKey}`}
                          className="block px-3 py-2 rounded-lg hover:bg-gray-50 dark:hover:bg-neutral-800"
                        >
                          <div className="text-sm font-medium">{sub.label}</div>
                          {sub.desc && (
                            <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                              {sub.desc}
                            </div>
                          )}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>
      </aside>
    </div>
  );
}

