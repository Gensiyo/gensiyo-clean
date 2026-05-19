export function flattenDictionary(
  value: unknown,
  prefix = "",
): Record<string, unknown> {
  if (value === null || typeof value !== "object" || Array.isArray(value)) {
    return prefix ? { [prefix]: value } : {};
  }

  const result: Record<string, unknown> = {};

  for (const [key, nested] of Object.entries(value)) {
    const nextPrefix = prefix ? `${prefix}.${key}` : key;
    const flattened = flattenDictionary(nested, nextPrefix);

    if (
      nested !== null &&
      typeof nested === "object" &&
      !Array.isArray(nested)
    ) {
      Object.assign(result, flattened);
    } else {
      result[nextPrefix] = nested;
    }
  }

  return result;
}

