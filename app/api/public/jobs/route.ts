import { NextResponse } from "next/server";
import { listPublishedJobRecords } from "@/lib/cms/careers-store";

export const dynamic = "force-dynamic";

export async function GET() {
  const jobs = await listPublishedJobRecords();
  return NextResponse.json(
    { jobs },
    { headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300" } },
  );
}
