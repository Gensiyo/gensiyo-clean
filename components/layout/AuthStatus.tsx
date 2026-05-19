import Link from "next/link";
import { UserButton } from "@clerk/nextjs";
import type { AuthContext } from "@/server/auth";
import type { AppDictionary } from "@/i18n/types";

type AuthStatusProps = {
  auth: AuthContext;
  dictionary: AppDictionary;
};

export function AuthStatus({ auth, dictionary }: AuthStatusProps) {
  if (!auth.isAuthenticated || !auth.user) {
    return (
      <div className="flex items-center gap-3">
        <Link
          href="/login"
          className="text-sm text-white/60 transition hover:text-white"
        >
          {dictionary.common.login}
        </Link>

        <Link
          href="/gen-invest/irm09"
          className="rounded-lg border border-cyan-400/30 bg-cyan-400/10 px-3 py-1.5 text-sm font-medium text-cyan-100 hover:bg-cyan-400/15"
        >
          {dictionary.common.getStarted}
        </Link>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3">
      <Link
        href="/launch"
        className="hidden text-sm text-white/65 transition hover:text-white md:block"
      >
        {dictionary.common.app}
      </Link>

      <UserButton
        showName
        userProfileMode="navigation"
        userProfileUrl="/account"
        appearance={{
          elements: {
            userButtonAvatarBox: "h-9 w-9 ring-1 ring-white/10",
            userButtonOuterIdentifier: "text-sm text-white/80",
            userButtonPopoverCard:
              "border border-white/10 bg-[#0F1522] shadow-2xl",
            userButtonPopoverActionButton:
              "text-white/75 hover:bg-white/5 hover:text-white",
            userButtonPopoverActionButtonText: "text-sm",
            userButtonPopoverFooter: "border-t border-white/10",
          },
        }}
      />
    </div>
  );
}

