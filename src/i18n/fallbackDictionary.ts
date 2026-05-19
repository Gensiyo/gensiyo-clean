type PlainObject = Record<string, unknown>;

function isPlainObject(value: unknown): value is PlainObject {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

export function withFallbackDictionary<T extends PlainObject>(
  primary: T,
  fallback: T,
): T {
  const result: PlainObject = { ...fallback };

  for (const [key, primaryValue] of Object.entries(primary)) {
    const fallbackValue = fallback[key];

    if (isPlainObject(primaryValue) && isPlainObject(fallbackValue)) {
      result[key] = withFallbackDictionary(primaryValue, fallbackValue);
    } else if (primaryValue !== undefined) {
      result[key] = primaryValue;
    }
  }

  return result as T;
}

