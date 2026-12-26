import type { Metadata } from "next";
import { EditorShell } from "@/components/cms-editor/EditorShell";

export const metadata: Metadata = {
  title: "MHIS Visual CMS",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminPage() {
  return <EditorShell />;
}
