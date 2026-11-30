import type { Metadata } from "next";
import { Suspense } from "react";
import { currentAdmin } from "@/lib/server/auth/session";
import { redirect } from "next/navigation";
import { AdminLoginForm } from "@/components/admin/login-form";
import { LogoSymbol } from "@/components/brand/logo";

export const metadata: Metadata = {
  title: "Administration — Connexion",
  robots: { index: false, follow: false },
};

async function AdminLoginContent() {
  const admin = await currentAdmin();
  if (admin) redirect("/admin");

  return (
    <div className="flex min-h-[80vh] flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-sm">
        <div className="text-center">
          <LogoSymbol className="mx-auto h-12 w-12 text-nuit" accent="#80612C" />
          <h1 className="mt-4 text-xl font-medium tracking-wide text-nuit">Administration</h1>
          <p className="mt-1 text-[0.85rem] text-pierre">Espace réservé aux organisateurs</p>
        </div>

        <div className="mt-8 surface p-8">
          <AdminLoginForm />
        </div>
      </div>
    </div>
  );
}

export default function AdminLoginPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[80vh] items-center justify-center text-pierre">
          <p>Chargement…</p>
        </div>
      }
    >
      <AdminLoginContent />
    </Suspense>
  );
}
