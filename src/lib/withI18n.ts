import { GetStaticProps, GetStaticPropsContext } from 'next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';

export async function withI18n(locale: string | undefined, extra: string[] = []) {
  const base = ["common"]; 
  return await serverSideTranslations(locale ?? "en", [...base, ...extra]);
}
export function withI18nGSP(
  namespaces: string[] = ['common'],
  additionalProps?: (context: GetStaticPropsContext) => Promise<Record<string, any>> | Record<string, any>
): GetStaticProps {
  return async (context: GetStaticPropsContext) => {
    const locale = context.locale || 'en';
    
    try {
      const translations = await serverSideTranslations(locale, namespaces);
      
      let extraProps = {};
      if (additionalProps) {
        extraProps = await additionalProps(context);
      }
      
      return {
        props: {
          ...translations,
          ...extraProps,
          locale,
        },
        revalidate: 60 * 60 * 24, // 24小时
      };
    } catch (error) {
      console.error('Error in withI18nGSP:', error);
      
      return {
        props: {
          _nextI18Next: {
            initialI18nStore: {},
            initialLocale: locale,
            ns: namespaces,
            userConfig: null,
          },
          locale,
        },
        revalidate: 60,
      };
    }
  };
}
