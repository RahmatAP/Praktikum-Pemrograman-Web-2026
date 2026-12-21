import Link from "next/link";
import { GraduationCap, LayoutDashboard, LogIn, UserPlus } from "lucide-react";

export const dynamic = "force-dynamic";

export default function Home() {
  return (
    <main className="grid min-h-dvh place-items-center bg-gradient-to-br from-blue-50 to-slate-100 p-4">
      <div className="card w-full max-w-xl text-center sm:p-10">
        <GraduationCap className="mx-auto size-12 text-blue-600" />
        <h1 className="mt-4 text-3xl font-bold text-slate-900">{process.env.APP_NAME || "Portal Praktikum Web"}</h1>
        <p className="mt-3 text-slate-500">Daftar, masuk, dan lihat profil praktikum Anda dalam satu tempat.</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/register" className="btn"><UserPlus className="size-4" />Registrasi Akun</Link>
          <Link href="/login" className="btn btn-light"><LogIn className="size-4" />Login</Link>
          <Link href="/dashboard" className="btn btn-light"><LayoutDashboard className="size-4" />Dashboard</Link>
        </div>
      </div>
    </main>
  );
}
