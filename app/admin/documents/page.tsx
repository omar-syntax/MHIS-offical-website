"use client";

import { CollectionWorkspace } from "@/components/admin/CollectionWorkspace";
import { documentsConfig } from "@/components/admin/collections";

export default function AdminDocumentsPage() {
  return <CollectionWorkspace config={documentsConfig} />;
}
