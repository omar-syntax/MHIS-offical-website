"use client";

import { CollectionWorkspace } from "@/components/admin/CollectionWorkspace";
import { albumsConfig } from "@/components/admin/collections";

export default function AdminGalleryPage() {
  return <CollectionWorkspace config={albumsConfig} />;
}
