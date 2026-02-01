// src/components/common/MobileNav.tsx
import Link from "next/link";
import { useMemo, useState } from "react";
import { useRouter } from "next/router";
import { useTranslation } from "react-i18next";

const GROUP_KEYS = ["mirror", "learn", "connect"] as const;
type GroupKey = (typeof GROUP_KEYS)[number];

function isGroupKey(value: string): value is GroupKey {
  return (GROUP_KEYS as readonly string[]).includes(value);
}

function getGroupKeyFromHref(href: string): GroupKey | null {
  if (!href || href === "/") return null;
  const seg = href.replace(/^\/+/, "").split("/")[0];
  return isGroupKey(seg) ? seg : null;
}

type NavItem = {
  href: string;
  label: string;
};

export default function MobileNav() {
  const router = useRouter();
  const { t } = useTranslation();

  const [open, setOpen] = useState(false);

  const items: NavItem[] = useMemo(
    () => [
      { href: "/", label: t("nav.home", "Home") },
      { href: "/method", label: t("nav.method", "Method") },
      { href: "/learn", label: t("nav.learn", "Learn") },
      { href: "/mirror", label: t("nav.mirror", "Mirror") },
      { href: "/connect", label: t("nav.connect", "Connect") },
    ],
    [t]
  );

  const activeGroup: GroupKey | null = useMemo(() => {
    // router.pathname 在 Next Router 下可能是 string | undefined
    const path = typeof router.asPath === "string" ? router.asPath : "";
    return getGroupKeyFromHref(path);
  }, [router.asPath]);

  return (
    <div className="sm:hidden">
      <button
        type="button"
        aria-label={t("nav.menu", "Menu")}
        className="inline-flex items-center justify-center rounded-md border px-3 py-2 text-sm"
        onClick={() => setOpen((v) => !v)}
      >
        {open ? t("nav.close", "Close") : t("nav.open", "Menu")}
      </button>

      {open && (
        <nav className="mt-3 rounded-lg border p-2">
          <ul className="space-y-1">
            {items.map((it) => {
              const key = getGroupKeyFromHref(it.href);
              const isActive = key ? activeGroup === key : router.asPath === it.href;

              return (
                <li key={it.href}>
                  <Link
                    href={it.href}
                    className={[
                      "block rounded-md px-3 py-2 text-sm",
                      isActive ? "bg-black text-white" : "hover:bg-gray-100",
                    ].join(" ")}
                    onClick={() => setOpen(false)}
                  >
                    {it.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </div>
  );
}

