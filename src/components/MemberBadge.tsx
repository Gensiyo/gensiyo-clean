// components/MemberBadge.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function MemberBadge({ isMember }: { isMember: boolean }) {
  const pathname = usePathname();
  const text = isMember ? "Member" : "Guest";
  const href = isMember ? "/logout" : `/login?next=${pathname}`;

  return (
    <Link href={href} className="flex items-center gap-1 text-sm opacity-80 hover:opacity-100 transition">
      {text}
      {isMember && <span className="w-2 h-2 rounded-full bg-blue-600"></span>}
    </Link>
  );
}

