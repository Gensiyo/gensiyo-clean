import { requireUser, getAuthContext } from "@/server/auth";
import { ensureUser } from "@/server/repositories/userRepository";
import { PageHeader } from "@/components/shared/PageHeader";
import { Section } from "@/components/shared/Section";
import { UserBadge } from "@/components/account/UserBadge";

export default async function AccountPage() {
  const user = await requireUser();
  const auth = await getAuthContext();

  await ensureUser(user.id, {
    email: user.email ?? null,
    name: user.name ?? null,
  });

  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-6 px-6 py-8">
      <PageHeader
        title="Account"
        subtitle="Authentication and profile placeholder for the current user."
      />

      <Section
        title="Profile"
        description="Current user identity as seen by the active auth provider."
      >
        <UserBadge
          name={user.name}
          email={user.email}
          provider={auth.provider}
        />
      </Section>

      <Section
        title="Auth Status"
        description="This area is ready for real provider integration later."
      >
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-white/70">
          <div>Provider: {auth.provider}</div>
          <div className="mt-2">Authenticated: {String(auth.isAuthenticated)}</div>
          <div className="mt-2">User ID: {user.id}</div>
        </div>
      </Section>

      <Section
        title="Future Account Actions"
        description="Reserved for real auth features."
      >
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-white/55">
            Edit profile (coming later)
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-white/55">
            Sign out (coming later)
          </div>
        </div>
      </Section>
    </main>
  );
}

