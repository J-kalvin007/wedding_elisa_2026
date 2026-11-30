import { Suspense, type ReactNode } from "react";
import Link from "next/link";
import { currentAdmin } from "@/lib/server/auth/session";
import { adminLogoutAction } from "@/app/admin/actions";
import { LogoSymbol } from "@/components/brand/logo";

async function AdminNav() {
  const admin = await currentAdmin();
  if (!admin) return null;

  return (
    <header className="border-b border-ligne bg-porcelaine">
      <div className="page-shell flex items-center justify-between py-3">
        <div className="flex items-center gap-6">
          <Link href="/admin" className="flex items-center gap-2">
            <LogoSymbol className="h-6 w-6 text-nuit" accent="#80612C" />
            <span className="font-medium tracking-wider uppercase text-[0.82rem] text-nuit">
              Admin · Mariage
            </span>
          </Link>
          <nav className="hidden md:flex items-center gap-4 text-[0.82rem]">
            <Link href="/admin" className="text-nuit/80 hover:text-nuit">
              Tableau de bord
            </Link>
            <Link href="/admin/invites" className="text-nuit/80 hover:text-nuit">
              Invités
            </Link>
            <a href="/api/admin/export" className="text-nuit/80 hover:text-nuit">
              Export CSV
            </a>
            <Link href="/" target="_blank" className="text-pierre hover:text-nuit">
              Voir le site ↗
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <span className="hidden sm:inline font-mono text-[0.78rem] text-pierre">
            {admin.email}
          </span>
          <form action={adminLogoutAction}>
            <button
              type="submit"
              className="btn btn-secondary text-[0.75rem] py-1.5 px-3 min-h-0"
            >
              Déconnexion
            </button>
          </form>
        </div>
      </div>
    </header>
  );
}

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-ivoire text-nuit">
      <Suspense fallback={null}>
        <AdminNav />
      </Suspense>
      <main className="flex-1 py-8">{children}</main>
    </div>
  );
}
