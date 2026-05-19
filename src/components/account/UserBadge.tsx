type UserBadgeProps = {
  name?: string | null;
  email?: string | null;
  provider?: string;
};

export function UserBadge({ name, email, provider }: UserBadgeProps) {
  const display = name || email || "User";
  const initial = display.charAt(0).toUpperCase();

  return (
    <div className="flex items-center gap-3">
      <div className="flex h-10 w-10 items-center justify-center rounded-full border border-cyan-400/20 bg-cyan-400/10 text-sm font-semibold text-cyan-100">
        {initial}
      </div>

      <div className="min-w-0">
        <div className="truncate text-sm font-medium text-white">{display}</div>
        <div className="truncate text-xs text-white/45">
          {provider ? `Auth: ${provider}` : "Authenticated"}
        </div>
      </div>
    </div>
  );
}

