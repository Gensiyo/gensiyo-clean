import { SignIn } from "@clerk/nextjs";
import { DEFAULT_LOCALE, isAppLocale } from "@/i18n/routing";
import { buildLaunchHref } from "@/i18n/authLinks";

export default async function LoginPage({
  searchParams,
}: {
  searchParams?: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = (await searchParams) ?? {};
  const localeParam =
    typeof params.locale === "string" && isAppLocale(params.locale)
      ? params.locale
      : DEFAULT_LOCALE;

  const redirectParam =
    typeof params.redirect === "string" ? params.redirect : undefined;

  const fallbackRedirectUrl = buildLaunchHref(localeParam, redirectParam);

  return (
    <main className="mx-auto flex min-h-[70vh] max-w-5xl items-center justify-center px-6 py-8">
      <SignIn
        fallbackRedirectUrl={fallbackRedirectUrl}
        signUpUrl={`/sign-up?locale=${localeParam}${
          redirectParam ? `&redirect=${encodeURIComponent(redirectParam)}` : ""
        }`}
        appearance={{
          elements: {
            rootBox: "w-full flex justify-center",
            card: "w-full max-w-md border border-white/10 bg-white/5 shadow-none",
            headerTitle: "text-white text-2xl font-semibold",
            headerSubtitle: "text-white/60",
          },
        }}
      />
    </main>
  );
}

