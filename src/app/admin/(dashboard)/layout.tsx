import Link from "next/link";
import { logout } from "@/app/actions/auth";
import { requireAdmin } from "@/lib/auth";

const links = [
  ["الرسائل", "/admin"],
  ["الخدمات", "/admin/services"],
  ["المشاريع", "/admin/projects"],
];

export default async function AdminDashboardLayout({ children }: { children: React.ReactNode }) {
  const user = await requireAdmin();

  return (
    <section className="container-page py-8">
      <div className="mb-6 flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4 md:flex-row md:items-center">
        <div>
          <p className="text-sm text-slate-500">مرحبًا</p>
          <h1 className="text-2xl font-black text-slate-950">{user.name}</h1>
        </div>
        <nav className="flex flex-wrap gap-2">
          {links.map(([label, href]) => (
            <Link key={href} href={href} className="rounded-lg border border-slate-200 px-4 py-2 font-bold text-slate-700 hover:border-sky-200 hover:text-sky-800">
              {label}
            </Link>
          ))}
          <form action={logout}>
            <button className="rounded-lg bg-slate-950 px-4 py-2 font-bold text-white">خروج</button>
          </form>
        </nav>
      </div>
      {children}
    </section>
  );
}
