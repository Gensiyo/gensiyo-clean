import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { useTranslation } from 'react-i18next';

export default function LanguageRouter({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { i18n } = useTranslation();

  useEffect(() => {
    const lang = (router.locale as string) || 'en';
    if (i18n.language !== lang) i18n.changeLanguage(lang);
  }, [router.locale, i18n]);

  return <>{children}</>;
}

