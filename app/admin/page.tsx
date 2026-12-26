import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { EditorShell } from "@/components/cms-editor/EditorShell";
import { requireCmsAdmin } from "@/lib/cms/auth";

export const metadata: Metadata = {
  title: "MHIS Visual CMS",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminPage() {
  const admin = await requireCmsAdmin();
  if (!admin.ok) redirect("/admin/login/");
  return <EditorShell adminEmail={admin.identity.email} />;
}
