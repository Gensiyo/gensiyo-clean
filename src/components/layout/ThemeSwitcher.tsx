import { ThemeSwitcherMenu } from "@/components/layout/ThemeSwitcherMenu";
import type { ThemeValue } from "@/lib/settings/theme";

type ThemeSwitcherProps = {
  theme: ThemeValue;
  label: string;
};

export function ThemeSwitcher({ theme, label }: ThemeSwitcherProps) {
  return (
    <ThemeSwitcherMenu
      currentTheme={theme}
      currentLabel={label}
    />
  );
}

