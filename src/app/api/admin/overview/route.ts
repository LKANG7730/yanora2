import { NextResponse } from "next/server";
import { listAdminOverview } from "@/lib/serverStore";

export async function GET() {
  const overview = await listAdminOverview();
  return NextResponse.json(overview);
}
