import { requireUser } from "@/features/auth/session";

export default async function Profile() {
  const user = await requireUser();
  const rows = [["Nama Lengkap", user.name], ["NIM", user.nim ?? "Belum diisi"], ["Email", user.email], ["Hak Akses", user.role]];
  return (
    <>
      <h1 className="text-2xl font-bold text-slate-900">Profil Pengguna</h1>
      <dl className="card mt-6 divide-y divide-slate-100">
        {rows.map(([k, v]) => (
          <div key={k} className="py-3 sm:flex"><dt className="w-48 text-sm text-slate-500">{k}</dt><dd className="break-all font-medium text-slate-900">{v}</dd></div>
        ))}
      </dl>
    </>
  );
}
