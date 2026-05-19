import type { AccountPageContract } from "@/lib/contracts/accountPage";

export function AccountIntegrationsCard({
  integrations,
}: {
  integrations: AccountPageContract["integrations"];
}) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {integrations.map((item) => (
        <div
          key={item.id}
          className="rounded-2xl border border-white/10 bg-white/5 p-5"
        >
          <div className="text-sm text-white/45">{item.status}</div>
          <div className="mt-2 text-lg font-medium text-white">{item.title}</div>
          <p className="mt-3 text-sm leading-6 text-white/60">{item.description}</p>
        </div>
      ))}
    </div>
  );
}

