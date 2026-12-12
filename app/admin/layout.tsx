import type { Metadata } from "next";
import type { ReactNode } from "react";

import { CmsProvider } from "@/lib/cms/store";
import { AdminRoot } from "@/components/admin/AdminRoot";

import "../admin-foundation.css";
import "../admin-shell.css";
import "../admin-components.css";
import "../admin-pages.css";
import "../admin-preview.css";
import "../admin-surfaces.css";

export const metadata: Metadata = {
  title: {
    default: "Content Studio",
    template: "%s | MHIS Content Studio",
  },
  description: "The MHIS Content Studio — a local, Firebase-ready CMS for the school website.",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <CmsProvider>
      <AdminRoot>{children}</AdminRoot>
    </CmsProvider>
  );
}
