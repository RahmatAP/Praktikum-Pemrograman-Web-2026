"use client";

import Link from "next/link";
import { useActionState } from "react";
import { GraduationCap } from "lucide-react";
import { login, register, type FormState } from "@/features/auth/actions";

const FIELDS = {
  name: { label: "Nama Lengkap", type: "text", auto: "name" },
  nim: { label: "NIM (opsional)", type: "text", auto: "off" },
  email: { label: "Email", type: "email", auto: "email" },
  password: { label: "Password", type: "password", auto: "current-password" },
};

export function AuthForm({ mode, notice }: { mode: "login" | "register"; notice?: string }) {
  const isLogin = mode === "login";
  const [state, action, pending] = useActionState<FormState, FormData>(isLogin ? login : register, {});
  const names = isLogin ? (["email", "password"] as const) : (["name", "nim", "email", "password"] as const);

  return (
    <main className="grid min-h-dvh place-items-center p-4">
      <div className="card w-full max-w-md sm:p-8">
        <GraduationCap className="size-10 text-blue-600" />
        <h1 className="mt-3 text-2xl font-bold text-slate-900">{isLogin ? "Masuk ke akun" : "Registrasi mahasiswa"}</h1>
        {notice && !state.error && <p role="status" className="mt-4 rounded-xl bg-emerald-50 p-3 text-sm text-emerald-700">{notice}</p>}
        {state.error && <p role="alert" className="mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-700">{state.error}</p>}
        <form action={action} className="mt-5 space-y-4">
          {names.map((n) => (
            <label key={n} className="block text-sm font-medium">
              {FIELDS[n].label}
              <input className="input" name={n} type={FIELDS[n].type} required={n !== "nim"}
                defaultValue={state.values?.[n]}
                minLength={n === "password" && !isLogin ? 6 : undefined}
                autoComplete={n === "password" && !isLogin ? "new-password" : FIELDS[n].auto} />
            </label>
          ))}
          <button className="btn w-full" disabled={pending}>{pending ? "Memproses..." : isLogin ? "Masuk" : "Daftar"}</button>
        </form>
        <p className="mt-5 text-center text-sm">
          {isLogin ? "Belum punya akun? " : "Sudah punya akun? "}
          <Link className="font-semibold text-blue-600" href={isLogin ? "/register" : "/login"}>{isLogin ? "Daftar" : "Login"}</Link>
        </p>
        <p className="mt-2 text-center text-sm"><Link href="/" className="text-slate-500">← Beranda</Link></p>
      </div>
    </main>
  );
}
