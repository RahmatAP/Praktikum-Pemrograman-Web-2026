"use server";

import bcrypt from "bcryptjs";
import { Prisma } from "@prisma/client";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { loginSchema, registerSchema } from "./schema";
import { COOKIE, MAX_AGE, signToken } from "./token";

export type FormState = { error?: string; values?: Record<string, string> };

const FAILED = "Terjadi gangguan pada server. Coba lagi.";

function read(form: FormData) {
  const get = (key: string) => String(form.get(key) ?? "");
  return { name: get("name"), nim: get("nim"), email: get("email"), password: get("password") };
}

export async function register(_: FormState, form: FormData): Promise<FormState> {
  const input = read(form);
  const values = { name: input.name, nim: input.nim, email: input.email };
  const parsed = registerSchema.safeParse(input);
  if (!parsed.success) return { error: parsed.error.issues[0].message, values };

  try {
    const password = await bcrypt.hash(parsed.data.password, 12);
    await prisma.user.create({ data: { ...parsed.data, password } });
  } catch (e) {
    if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2002")
      return { error: "Email sudah terdaftar.", values };
    console.error("register gagal", e instanceof Error ? e.name : e);
    return { error: FAILED, values };
  }
  redirect("/login?registered=1");
}

export async function login(_: FormState, form: FormData): Promise<FormState> {
  const input = read(form);
  const values = { email: input.email };
  const parsed = loginSchema.safeParse(input);
  if (!parsed.success) return { error: parsed.error.issues[0].message, values };

  try {
    const user = await prisma.user.findUnique({ where: { email: parsed.data.email } });
    if (!user || !(await bcrypt.compare(parsed.data.password, user.password)))
      return { error: "Email atau password salah.", values };

    (await cookies()).set(COOKIE, await signToken(user.id), {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: MAX_AGE,
      path: "/",
    });
  } catch (e) {
    console.error("login gagal", e instanceof Error ? e.name : e);
    return { error: FAILED, values };
  }
  redirect("/dashboard");
}

export async function logout() {
  (await cookies()).delete(COOKIE);
  redirect("/login");
}
