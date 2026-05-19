import { UserButton } from "@clerk/nextjs";
import type { AuthContext } from "@/server/auth";
import type { AppDictionary, AppLocale } from "@/i18n/types";
import { withLocale } from "@/i18n/links";
import { LocalizedLink } from "@/components/shared/LocalizedLink";
import { buildLoginHref, buildLaunchHref } from "@/i18n/authLinks";

type AuthStatusLocalizedProps = {
  auth: AuthContext;
  dictionary: AppDictionary;
  locale: AppLocale;
};

export function AuthStatusLocalized({
  auth,
  dictionary,
  locale,
}: AuthStatusLocalizedProps) {
  if (!auth.isAuthenticated || !auth.user) {
    return (
      <div className="flex items-center gap-3">
        <a
          href={buildLoginHref(locale, withLocale(locale, "/app"))}
          className="text-sm text-white/60 transition hover:text-white"
        >
          {dictionary.common.login}
        </a>

        <a
          href={buildLoginHref(locale, withLocale(locale, "/gen-invest/irm09"))}
          className="rounded-lg border border-cyan-400/30 bg-cyan-400/10 px-3 py-1.5 text-sm font-medium text-cyan-100 hover:bg-cyan-400/15"
        >
          {dictionary.common.getStarted}
        </a>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3">
      <a
        href={buildLaunchHref(locale, withLocale(locale, "/app"))}
        className="hidden text-sm text-white/65 transition hover:text-white md:block"
      >
        {dictionary.common.app}
      </a>

      <UserButton
        showName
        userProfileMode="navigation"
        userProfileUrl={withLocale(locale, "/account")}
        afterSignOutUrl={withLocale(locale, "/")}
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

