import { redirect } from "next/navigation";
import { AuthForm } from "@/components/auth-form";
import { getUser } from "@/features/auth/session";

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ registered?: string }> }) {
  if (await getUser()) redirect("/dashboard");
  const { registered } = await searchParams;
  return <AuthForm mode="login" notice={registered ? "Registrasi berhasil. Silakan login." : undefined} />;
}
