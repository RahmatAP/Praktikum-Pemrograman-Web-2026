import Link from "next/link";
import { GraduationCap, LayoutDashboard, LogOut, UserRound } from "lucide-react";
import { logout } from "@/features/auth/actions";
import { requireUser } from "@/features/auth/session";

const link = "flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-blue-100 hover:bg-white/10";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser();
  return (
    <div className="min-h-dvh md:flex">
      <aside className="bg-slate-900 p-4 md:w-60 md:shrink-0">
        <p className="mb-4 flex items-center gap-2 font-bold text-white"><GraduationCap />Portal Praktikum</p>
        <nav className="flex gap-1 md:flex-col">
          <Link className={link} href="/dashboard"><LayoutDashboard className="size-4" />Dashboard</Link>
          <Link className={link} href="/dashboard/profile"><UserRound className="size-4" />Profil</Link>
        </nav>
      </aside>
      <div className="min-w-0 flex-1">
        <header className="flex items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-3 sm:px-8">
          <span className="truncate text-sm font-semibold text-slate-900">{user.name}</span>
          <form action={logout}><button className="btn btn-light"><LogOut className="size-4" />Logout</button></form>
        </header>
        <main className="mx-auto max-w-5xl p-4 sm:p-8">{children}</main>
      </div>
    </div>
  );
}
