import { NextResponse } from "next/server";
import { listPublishedNewsRecords } from "@/lib/cms/news-store";

export const dynamic = "force-dynamic";

export async function GET() {
  const records = await listPublishedNewsRecords();
  return NextResponse.json(
    { stories: records.map((record) => ({ ...record, updatedAt: record.updatedAt })) },
    { headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300" } },
  );
}
