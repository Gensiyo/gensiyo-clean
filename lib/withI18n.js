import { serverSideTranslations } from 'next-i18next/serverSideTranslations';

export const withI18nGSP = (namespaces = []) => {
  return async (context) => {
    const { locale = 'en' } = context;
    
    const allNamespaces = ['common', 'footer', ...namespaces];
    
    return {
      props: {
        ...(await serverSideTranslations(locale, allNamespaces)),
      },
    };
  };
};

