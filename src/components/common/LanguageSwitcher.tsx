// src/components/common/LanguageSwitcher.tsx
import { useTranslation } from "react-i18next";

const SUPPORTED = ["en","zh","de"];

export default function LanguageSwitcher() {
  const { i18n } = useTranslation();
  return (
    <div className="flex gap-2">
      {SUPPORTED.map(lng => (
        <button
          key={lng}
          onClick={() => { i18n.changeLanguage(lng); }}
          className={i18n.language.startsWith(lng) ? "font-bold underline" : ""}
        >
          {lng.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
