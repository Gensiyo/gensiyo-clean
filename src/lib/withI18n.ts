// src/lib/withI18n.ts
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import type { GetStaticProps, GetServerSideProps } from 'next';

export function withI18nStatic(ns: string[] = []) {
  const gsp: GetStaticProps = async ({ locale }) => {
    return {
      props: {
        ...(await serverSideTranslations(locale ?? 'zh', ['common', 'footer', ...ns])),
      },
    };
  };
  return gsp;
}

export function withI18nServer(ns: string[] = []) {
  const gssp: GetServerSideProps = async ({ locale }) => {
    return {
      props: {
        ...(await serverSideTranslations(locale ?? 'zh', ['common', 'footer', ...ns])),
      },
    };
  };
  return gssp;
}

