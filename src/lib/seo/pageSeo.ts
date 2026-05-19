import type { AppDictionary } from "@/i18n/types";
import type { PageSeoKey } from "./types";

export function getPageSeo(dictionary: AppDictionary): Record<
  PageSeoKey,
  {
    title: string;
    description: string;
    path: string;
  }
> {
  return {
    home: {
      title: dictionary.seo.homeTitle,
      description: dictionary.seo.homeDescription,
      path: "/",
    },
    method: {
      title: dictionary.seo.methodTitle,
      description: dictionary.seo.methodDescription,
      path: "/method",
    },
    pricing: {
      title: dictionary.seo.pricingTitle,
      description: dictionary.seo.pricingDescription,
      path: "/pricing",
    },
    account: {
      title: dictionary.seo.accountTitle,
      description: dictionary.seo.accountDescription,
      path: "/account",
    },
    appHub: {
      title: dictionary.seo.appHubTitle,
      description: dictionary.seo.appHubDescription,
      path: "/app",
    },
    cockpit: {
      title: dictionary.seo.cockpitTitle,
      description: dictionary.seo.cockpitDescription,
      path: "/cockpit",
    },
    irm: {
      title: dictionary.seo.irmTitle,
      description: dictionary.seo.irmDescription,
      path: "/gen-invest/irm09",
    },
    mirror: {
      title: dictionary.seo.mirrorTitle,
      description: dictionary.seo.mirrorDescription,
      path: "/mirror",
    },
    sandbox: {
      title: dictionary.seo.sandboxTitle,
      description: dictionary.seo.sandboxDescription,
      path: "/sandbox",
    },
  };
}

