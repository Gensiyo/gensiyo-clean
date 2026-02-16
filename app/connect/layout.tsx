// app/connect/layout.tsx
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function ConnectLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const c = await cookies();

  const userId = c.get("userId")?.value;      // 临时：未来接 auth
  const member = c.get("member")?.value;      // 临时：active 才放行

  if (!userId || member !== "active") {
    redirect("/membership");
  }

  return <>{children}</>;
}

