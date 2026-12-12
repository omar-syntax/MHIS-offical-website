"use client";

import { CollectionWorkspace } from "@/components/admin/CollectionWorkspace";
import { eventsConfig } from "@/components/admin/collections";

export default function AdminEventsPage() {
  return <CollectionWorkspace config={eventsConfig} />;
}
