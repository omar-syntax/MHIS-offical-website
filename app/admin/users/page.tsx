"use client";

import { CollectionWorkspace } from "@/components/admin/CollectionWorkspace";
import { usersConfig } from "@/components/admin/collections";

export default function AdminUsersPage() {
  return <CollectionWorkspace config={usersConfig} />;
}
