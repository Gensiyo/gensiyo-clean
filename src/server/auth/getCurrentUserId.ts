import { requireUser } from "@/server/auth";
import { ensureUser } from "@/server/repositories/userRepository";

const user = await requireUser();
await ensureUser(user.id, {
  email: user.email ?? null,
  name: user.name ?? null,
});

