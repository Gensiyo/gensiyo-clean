import { flattenDictionary } from "./flattenDictionary";

export interface DictionaryCheckResult {
  locale: string;
  missingKeys: string[];
  extraKeys: string[];
  nonStringLeafKeys: string[];
  ok: boolean;
}

export function checkDictionaryShape(
  reference: unknown,
  target: unknown,
  locale: string,
): DictionaryCheckResult {
  const refFlat = flattenDictionary(reference);
  const targetFlat = flattenDictionary(target);

  const refKeys = Object.keys(refFlat).sort();
  const targetKeys = Object.keys(targetFlat).sort();

  const refSet = new Set(refKeys);
  const targetSet = new Set(targetKeys);

  const missingKeys = refKeys.filter((key) => !targetSet.has(key));
  const extraKeys = targetKeys.filter((key) => !refSet.has(key));

  const nonStringLeafKeys = targetKeys.filter((key) => {
    const value = targetFlat[key];
    return typeof value !== "string";
  });

  return {
    locale,
    missingKeys,
    extraKeys,
    nonStringLeafKeys,
    ok:
      missingKeys.length === 0 &&
      extraKeys.length === 0 &&
      nonStringLeafKeys.length === 0,
  };
}

