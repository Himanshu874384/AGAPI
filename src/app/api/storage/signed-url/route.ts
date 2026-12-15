import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

const ALLOWED_BUCKETS = new Set([
  "professional-docs",
  "prescriptions",
  "care-updates",
]);

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const bucket = searchParams.get("bucket") ?? "";
  const path = searchParams.get("path") ?? "";

  if (!ALLOWED_BUCKETS.has(bucket) || !path || path.includes("..")) {
    return NextResponse.json({ error: "Invalid file reference." }, { status: 400 });
  }

  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const admin = createSupabaseAdminClient();
  const { data: isAdmin } = await admin
    .from("admin_users")
    .select("id")
    .eq("user_id", user.id)
    .eq("is_active", true)
    .maybeSingle();

  const ownerPrefix = path.split("/")[0];
  let authorized = Boolean(isAdmin) || ownerPrefix === user.id;

  // Allow customer to read care-update attachments for their own bookings,
  // or assigned pro to read prescriptions for their assigned bookings.
  if (!authorized && bucket === "care-updates") {
    const { data: customer } = await admin
      .from("customer_profiles")
      .select("id")
      .eq("user_id", user.id)
      .maybeSingle();
    if (customer) {
      const { data: updateMatch } = await admin
        .from("service_updates")
        .select("id, bookings!inner(customer_id)")
        .contains("attachment_paths", [path])
        .eq("is_visible_to_family", true)
        .eq("bookings.customer_id", customer.id)
        .limit(1)
        .maybeSingle();
      authorized = Boolean(updateMatch);
    }
  }

  if (!authorized && bucket === "prescriptions") {
    const { data: pro } = await admin
      .from("care_professionals")
      .select("id")
      .eq("user_id", user.id)
      .maybeSingle();
    if (pro) {
      const { data: bookingMatch } = await admin
        .from("bookings")
        .select("id, booking_assignments!inner(professional_id, status)")
        .eq("prescription_storage_path", path)
        .eq("booking_assignments.professional_id", pro.id)
        .in("booking_assignments.status", ["assigned", "accepted", "completed"])
        .limit(1)
        .maybeSingle();
      authorized = Boolean(bookingMatch);
    }
  }

  if (!authorized) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { data, error } = await admin.storage
    .from(bucket)
    .createSignedUrl(path, 120);

  if (error || !data?.signedUrl) {
    return NextResponse.json({ error: "Unable to generate signed link." }, { status: 404 });
  }

  return NextResponse.json({ signedUrl: data.signedUrl });
}
