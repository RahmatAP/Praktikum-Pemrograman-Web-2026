import Link from "next/link";
import { requireUser } from "@/features/auth/session";

export default async function Dashboard() {
  const user = await requireUser();
  const items = [
    ["ID Pengguna", `#${user.id}`],
    ["Nama Lengkap", user.name],
    ["Email", user.email],
    ["Hak Akses", user.role],
    ["Waktu Login", user.loginAt.toLocaleString("id-ID", { timeZone: "Asia/Jakarta", dateStyle: "medium", timeStyle: "short" }) + " WIB"],
  ];
  return (
    <>
      <h1 className="text-2xl font-bold text-slate-900">Selamat datang, {user.name}</h1>
      <dl className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map(([k, v]) => (
          <div key={k} className="card"><dt className="text-sm text-slate-500">{k}</dt><dd className="mt-1 break-words text-lg font-semibold text-slate-900">{v}</dd></div>
        ))}
      </dl>
      <Link href="/dashboard/profile" className="btn mt-6">Lihat Profil</Link>
    </>
  );
}
