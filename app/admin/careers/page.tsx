"use client";

import { CollectionWorkspace } from "@/components/admin/CollectionWorkspace";
import { jobsConfig } from "@/components/admin/collections";

export default function AdminCareersPage() {
  return <CollectionWorkspace config={jobsConfig} />;
}
