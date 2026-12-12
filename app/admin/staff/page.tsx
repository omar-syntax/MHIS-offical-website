"use client";

import { CollectionWorkspace } from "@/components/admin/CollectionWorkspace";
import { staffConfig } from "@/components/admin/collections";

export default function AdminStaffPage() {
  return <CollectionWorkspace config={staffConfig} />;
}
