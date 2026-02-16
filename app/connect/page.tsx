// app/connect/page.tsx
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function ConnectEntry() {
  const c = await cookies();
  const userId = c.get("userId")?.value;
  const member = c.get("member")?.value;
  const rules = c.get("connect_rules")?.value;

  if (!userId) redirect("/auth/login?next=/connect/board");
  if (member !== "active" || rules !== "yes") redirect("/connect/membership?next=/connect/board");

  redirect("/connect/board");
}

