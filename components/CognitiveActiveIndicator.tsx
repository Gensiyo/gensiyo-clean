"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface CAIProps {
  active?: boolean;
}

export default function CognitiveActiveIndicator({ active }: CAIProps) {
  const pathname = usePathname();

  const governance =
    pathname.startsWith("/method") ||
    pathname.startsWith("/for-organizations/method");

  const colorClass = governance
    ? "bg-blue-600"        // Governance Mode
    : "bg-green-600";      // Cognitive Active

  return (
    <Link
      href={active ? "/logout" : "/login"}
      className="flex items-center gap-2 text-sm opacity-80 hover:opacity-100 transition"
    >
      <span>Member</span>

      {active && (
        <span className="relative flex h-2 w-2">
          <span
            className={`relative inline-flex rounded-full h-2 w-2 ${colorClass}`}
          ></span>
        </span>
      )}
    </Link>
  );
}

