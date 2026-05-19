type ThemeShellProps = {
  theme: "dark" | "light";
  children: React.ReactNode;
};

export function ThemeShell({ theme, children }: ThemeShellProps) {
  const isDark = theme === "dark";

  return (
    <div
      data-theme={theme}
      className={
        isDark
          ? "min-h-screen bg-[#0B0F1A] text-white"
          : "min-h-screen bg-[#F5F7FB] text-[#111827]"
      }
    >
      <div
        className={
          isDark
            ? "min-h-screen bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.05),transparent_28%),#0B0F1A]"
            : "min-h-screen bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.08),transparent_26%),#F5F7FB]"
        }
      >
        {children}
      </div>
    </div>
  );
}

