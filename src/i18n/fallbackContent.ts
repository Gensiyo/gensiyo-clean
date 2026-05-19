type PlainObject = Record<string, unknown>;

function isPlainObject(value: unknown): value is PlainObject {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

export function withFallbackContent<T extends PlainObject>(
  primary: T | null | undefined,
  fallback: T | null | undefined,
): T | null {
  if (!fallback && !primary) return null;
  if (!fallback && primary) return primary;
  if (fallback && !primary) return fallback;

  const result: PlainObject = { ...(fallback as PlainObject) };

  for (const [key, primaryValue] of Object.entries(primary as PlainObject)) {
    const fallbackValue = (fallback as PlainObject)[key];

    if (isPlainObject(primaryValue) && isPlainObject(fallbackValue)) {
      result[key] = withFallbackContent(primaryValue, fallbackValue);
    } else if (primaryValue !== undefined) {
      result[key] = primaryValue;
    }
  }

  return result as T;
}

