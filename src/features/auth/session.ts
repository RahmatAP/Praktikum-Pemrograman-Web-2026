import "server-only";
import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { COOKIE, verifyToken } from "./token";

// Identitas dan role selalu diambil dari database, bukan dari cookie
export const getUser = cache(async () => {
  const session = await verifyToken((await cookies()).get(COOKIE)?.value);
  if (!session) return null;
  const user = await prisma.user.findUnique({
    where: { id: session.userId },
    select: { id: true, nim: true, name: true, email: true, role: true },
  });
  return user && { ...user, loginAt: new Date(session.issuedAt * 1000) };
});

export async function requireUser() {
  return (await getUser()) ?? redirect("/login");
}
