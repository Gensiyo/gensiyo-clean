export function toLanguageLabel(language: string) {
  switch (language) {
    case "Deutsch":
      return "DE";
    case "中文":
      return "ZH";
    case "English":
    default:
      return "EN";
  }
}

