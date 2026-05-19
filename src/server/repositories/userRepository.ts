import { prisma } from "@/server/db/prisma";

export async function ensureUser(
  userId: string,
  profile?: {
    email?: string | null;
    name?: string | null;
  },
) {
  const existing = await prisma.user.findUnique({
    where: { id: userId },
  });

  if (existing) {
    return prisma.user.update({
      where: { id: userId },
      data: {
        email: profile?.email ?? existing.email,
        name: profile?.name ?? existing.name,
      },
    });
  }

  return prisma.user.create({
    data: {
      id: userId,
      email: profile?.email ?? null,
      name: profile?.name ?? null,
    },
  });
}

