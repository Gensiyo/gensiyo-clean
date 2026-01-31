import { GetStaticProps } from 'next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';

export function withI18nGSP(
  namespaces: string[] = ['common'],
  getStaticPropsFunc?: GetStaticProps
): GetStaticProps {
  return async (context) => {
    const locale = context.locale || 'en';
    
    const allNamespaces = Array.from(new Set(['common', ...namespaces]));
    
    const translations = await serverSideTranslations(locale, allNamespaces);
    
    let customProps = {};
    if (getStaticPropsFunc) {
      const result = await getStaticPropsFunc(context);
      if ('props' in result) {
        customProps = result.props;
      } else {
        return result;
      }
    }
    
    return {
      props: {
        ...customProps,
        ...translations,
      },
    };
  };
}

