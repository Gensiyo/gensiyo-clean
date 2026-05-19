// src/utils/withI18nGSP.ts
// App Router 项目不需要 next-i18next 的 serverSideTranslations。
// 这里提供一个兼容旧代码的 no-op wrapper：
// - 保持相同导出名 withI18nGSP
// - 不再依赖 next-i18next
// - 如果你仍有 Pages Router 的 GSP 代码引用它，也能正常编译

import type { GetStaticProps, GetStaticPropsContext, GetStaticPropsResult } from "next";

type PropsRecord = Record<string, unknown>;

export function withI18nGSP<P extends PropsRecord = PropsRecord>(
  namespaces: string[] = ["common"],
  gsp?: GetStaticProps<P>
): GetStaticProps<P & { _i18n?: { namespaces: string[] } }> {
  return async (
    ctx: GetStaticPropsContext
  ): Promise<GetStaticPropsResult<P & { _i18n?: { namespaces: string[] } }>> => {
    const base = { _i18n: { namespaces } };

    if (!gsp) {
      return { props: base as P & { _i18n?: { namespaces: string[] } } };
    }

    const result = await gsp(ctx);

    // passthrough for redirect / notFound
    if ("redirect" in result || "notFound" in result) {
      return result as GetStaticPropsResult<P & { _i18n?: { namespaces: string[] } }>;
    }

    // merge props
    return {
      ...result,
      props: {
        ...base,
        ...(result.props ?? {}),
      } as P & { _i18n?: { namespaces: string[] } },
    };
  };
}

