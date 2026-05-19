import Link from "next/link";
import { withLocale } from "@/i18n/links";
import type { AppLocale } from "@/i18n/types";

type LocalizedLinkProps = Omit<React.ComponentProps<typeof Link>, "href"> & {
  locale: AppLocale;
  href: string;
};

export function LocalizedLink({
  locale,
  href,
  ...props
}: LocalizedLinkProps) {
  return <Link href={withLocale(locale, href)} {...props} />;
}

