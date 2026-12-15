import { NextResponse } from "next/server";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

export async function GET() {
  try {
    const admin = createSupabaseAdminClient();
    const { count, error } = await admin
      .from("services")
      .select("id", { count: "exact", head: true });

    if (error) {
      return NextResponse.json(
        { status: "degraded", db: "error" },
        { status: 500 }
      );
    }

    return NextResponse.json({
      status: "ok",
      db: "connected",
      servicesCount: count ?? 0,
      timestamp: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json(
      { status: "unconfigured" },
      { status: 503 }
    );
  }
}
