export default function Callout({
  type = "info",
  children
}: { type?: "info" | "tip" | "warn" | "danger"; children: React.ReactNode }) {
  const styles: Record<string, string> = {
    info: "border-sky-300 bg-sky-50 text-sky-800 dark:bg-sky-950/40 dark:text-sky-200",
    tip: "border-emerald-300 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200",
    warn: "border-amber-300 bg-amber-50 text-amber-800 dark:bg-amber-950/40 dark:text-amber-200",
    danger:"border-rose-300 bg-rose-50 text-rose-800 dark:bg-rose-950/40 dark:text-rose-200"
  };
  return (
    <div className={`my-4 rounded-xl border p-4 ${styles[type] || styles.info}`}>
      {children}
    </div>
  );
}

