import { flattenDictionary } from "./flattenDictionary";

export interface ContentDictionaryCheckResult {
  group: string;
  locale: string;
  missingKeys: string[];
  nonStringLeafKeys: string[];
  ok: boolean;
}

export function checkContentDictionaryShape(
  reference: unknown,
  target: unknown,
  group: string,
  locale: string,
): ContentDictionaryCheckResult {
  const refFlat = flattenDictionary(reference);
  const targetFlat = flattenDictionary(target);

  const refKeys = Object.keys(refFlat).sort();
  const targetSet = new Set(Object.keys(targetFlat));

  const missingKeys = refKeys.filter((key) => !targetSet.has(key));

  const nonStringLeafKeys = Object.keys(targetFlat).filter((key) => {
    const value = targetFlat[key];
    return typeof value !== "string";
  });

  return {
    group,
    locale,
    missingKeys,
    nonStringLeafKeys,
    ok: missingKeys.length === 0 && nonStringLeafKeys.length === 0,
  };
}

