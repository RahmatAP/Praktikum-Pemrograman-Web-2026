
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";

export default async function ProfilePage() {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get("praktikum_session");

  if (!sessionCookie) {
    redirect("/login");
  }

  const userData = JSON.parse(sessionCookie.value);

  return (
    <main className="min-h-screen bg-slate-50 p-6">
      <div className="mx-auto max-w-3xl rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="mb-6 text-2xl font-bold text-slate-800">
          Profil Pengguna
        </h1>

        <div className="space-y-4 text-sm text-slate-700">
          <p>
            <strong>Nama Lengkap:</strong> {userData.name}
          </p>

          <p>
            <strong>NIM:</strong> {userData.nim || "Belum diisi"}
          </p>

          <p>
            <strong>Email:</strong> {userData.email}
          </p>

          <p>
            <strong>Hak Akses:</strong> {userData.role}
          </p>
        </div>

        <Link
          href="/dashboard"
          className="mt-6 inline-block text-blue-600 hover:underline"
        >
          Kembali ke Dashboard
        </Link>
      </div>
    </main>
  );
}
