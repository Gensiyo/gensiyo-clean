// src/components/auth/UserMenu.tsx
"use client";

import { useState } from "react";
import { useUser } from "@/lib/user/useUser";
import { LogOut, User, Building2 } from "lucide-react";

export default function UserMenu() {
  const { user, logout } = useUser();
  const [open, setOpen] = useState(false);

  if (!user) return null;

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
      >
        {user.accountType === "individual" ? (
          <User className="w-4 h-4" />
        ) : (
          <Building2 className="w-4 h-4" />
        )}
        <span className="text-sm text-white">
          {user.name || user.email}
        </span>
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-64 rounded-xl bg-slate-900 border border-white/10 shadow-xl overflow-hidden">
          <div className="p-4 border-b border-white/10">
            <div className="text-sm text-slate-400">
              {user.accountType === "individual" ? "Individual" : "Organization"}
            </div>
            <div className="text-white font-medium">{user.email}</div>
            {user.organizationName && (
              <div className="text-sm text-slate-400 mt-1">
                {user.organizationName}
              </div>
            )}
          </div>

          <button
            onClick={() => {
              logout();
              setOpen(false);
            }}
            className="w-full flex items-center gap-2 px-4 py-3 text-left text-red-400 hover:bg-red-500/10 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span className="text-sm">Sign Out</span>
          </button>
        </div>
      )}
    </div>
  );
}

