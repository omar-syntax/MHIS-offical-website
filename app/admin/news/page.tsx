"use client";

import { CollectionWorkspace } from "@/components/admin/CollectionWorkspace";
import { newsConfig } from "@/components/admin/collections";

export default function AdminNewsPage() {
  return <CollectionWorkspace config={newsConfig} />;
}
