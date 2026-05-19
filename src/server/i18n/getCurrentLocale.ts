import { getCurrentDictionary } from "./getCurrentDictionary";

export async function getCurrentLocale() {
  const { locale } = await getCurrentDictionary();
  return locale;
}

