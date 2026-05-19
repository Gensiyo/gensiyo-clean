import { LanguageSwitcherMenu } from "@/components/layout/LanguageSwitcherMenu";

type LanguageSwitcherProps = {
  language: "English" | "Deutsch" | "中文";
  label: string;
};

export function LanguageSwitcher({
  language,
  label,
}: LanguageSwitcherProps) {
  return (
    <LanguageSwitcherMenu
      currentLanguage={language}
      currentLabel={label}
    />
  );
}

