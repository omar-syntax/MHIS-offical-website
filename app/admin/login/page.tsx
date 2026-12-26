import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { requireCmsAdmin } from "@/lib/cms/auth";
import { AdminLoginForm } from "@/components/cms-editor/AdminLoginForm";

export const metadata: Metadata = {
  title: "MHIS CMS Login",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage() {
  const admin = await requireCmsAdmin();
  if (admin.ok) redirect("/admin/");

  return (
    <div className="min-h-screen bg-[#f4f6f6] px-4 py-12 text-[#1f2d2d]">
      <div className="mx-auto w-full max-w-md rounded-xl border border-[#d7e0df] bg-white p-6 shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#6a7c7c]">MHIS</p>
        <h1 className="mt-2 text-2xl font-semibold">CMS Login</h1>
        <p className="mt-2 text-sm text-[#607272]">Sign in with your MHIS email/password account to open the visual CMS.</p>
        <div className="mt-6">
          <AdminLoginForm />
        </div>
      </div>
    </div>
  );
}
