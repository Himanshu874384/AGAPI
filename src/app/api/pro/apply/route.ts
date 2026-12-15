import { NextResponse } from "next/server";
import { z } from "zod";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { indianPhoneSchema } from "@/lib/validation/schemas";

const proApplicationSchema = z.object({
  fullName: z.string().trim().min(2).max(100),
  phone: indianPhoneSchema,
  city: z.string().trim().min(2).max(60).default("Kanpur"),
  serviceCategory: z.enum([
    "nurse",
    "physiotherapist",
    "pathology_collector",
    "companion",
  ]),
  qualifications: z.string().trim().min(2).max(300),
  experienceYears: z.coerce.number().int().min(0).max(60),
  registrationNumber: z.string().trim().max(100).optional(),
  bio: z.string().trim().max(1000).optional(),
  servicePinCodes: z.array(z.string().regex(/^[1-8]\d{5}$/)).min(1, "Select at least one service PIN code."),
  availabilityNotes: z.string().trim().max(300).optional(),
  bankAccountHolder: z.string().trim().max(100).optional(),
  bankAccountLast4: z
    .string()
    .trim()
    .regex(/^\d{4}$/, "Enter only the last 4 digits of your bank account.")
    .optional()
    .or(z.literal("")),
  bankIfsc: z.string().trim().max(20).optional(),
  documents: z
    .array(
      z.object({
        documentType: z.string().min(2).max(60),
        fileName: z.string().min(1).max(200),
        storagePath: z.string().min(5).max(400),
      })
    )
    .min(1, "Upload at least one identity or qualification document."),
});

export async function POST(request: Request) {
  try {
    const supabase = await createSupabaseServerClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json(
        { error: "Please sign in or create an account before submitting your Care Partner application." },
        { status: 401 }
      );
    }

    const body = await request.json();
    const parsed = proApplicationSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid application details." },
        { status: 400 }
      );
    }

    // Ensure every uploaded document path stays scoped to this user's folder prefix
    for (const doc of parsed.data.documents) {
      if (!doc.storagePath.startsWith(`${user.id}/`) || doc.storagePath.includes("..")) {
        return NextResponse.json(
          { error: "Invalid document ownership path." },
          { status: 403 }
        );
      }
    }

    const admin = createSupabaseAdminClient();

    // Prevent overwriting an already-approved professional or admin user role carelessly
    const { data: existingAdmin } = await admin
      .from("admin_users")
      .select("id")
      .eq("user_id", user.id)
      .maybeSingle();

    if (existingAdmin) {
      return NextResponse.json(
        { error: "Administrator accounts cannot apply as care professionals." },
        { status: 403 }
      );
    }

    await admin
      .from("users")
      .update({
        full_name: parsed.data.fullName,
        phone: parsed.data.phone,
        role: "care_professional",
      })
      .eq("id", user.id);

    const { data: existingPro } = await admin
      .from("care_professionals")
      .select("id, verification_status")
      .eq("user_id", user.id)
      .maybeSingle();

    let professionalId = existingPro?.id;

    if (existingPro) {
      await admin
        .from("care_professionals")
        .update({
          service_category: parsed.data.serviceCategory,
          qualifications: parsed.data.qualifications,
          experience_years: parsed.data.experienceYears,
          registration_number: parsed.data.registrationNumber || null,
          bio: parsed.data.bio || null,
          city: parsed.data.city,
          service_pin_codes: parsed.data.servicePinCodes,
          availability_schedule: { notes: parsed.data.availabilityNotes || "" },
          bank_account_holder: parsed.data.bankAccountHolder || null,
          bank_account_last4: parsed.data.bankAccountLast4 || null,
          bank_ifsc: parsed.data.bankIfsc?.toUpperCase() || null,
          verification_status:
            existingPro.verification_status === "approved"
              ? "approved"
              : "pending_review",
        })
        .eq("id", existingPro.id);
    } else {
      const { data: inserted, error: insertErr } = await admin
        .from("care_professionals")
        .insert({
          user_id: user.id,
          service_category: parsed.data.serviceCategory,
          qualifications: parsed.data.qualifications,
          experience_years: parsed.data.experienceYears,
          registration_number: parsed.data.registrationNumber || null,
          bio: parsed.data.bio || null,
          city: parsed.data.city,
          service_pin_codes: parsed.data.servicePinCodes,
          availability_schedule: { notes: parsed.data.availabilityNotes || "" },
          bank_account_holder: parsed.data.bankAccountHolder || null,
          bank_account_last4: parsed.data.bankAccountLast4 || null,
          bank_ifsc: parsed.data.bankIfsc?.toUpperCase() || null,
          verification_status: "pending_review",
          is_available: false,
        })
        .select("id")
        .single();

      if (insertErr || !inserted) {
        return NextResponse.json(
          { error: "Unable to save application." },
          { status: 500 }
        );
      }
      professionalId = inserted.id;
    }

    if (professionalId) {
      await admin.from("professional_documents").insert(
        parsed.data.documents.map((doc) => ({
          professional_id: professionalId,
          document_type: doc.documentType,
          file_name: doc.fileName,
          storage_path: doc.storagePath,
          verification_status: "pending",
        }))
      );
    }

    await admin.from("notifications").insert({
      user_id: user.id,
      channel: "in_app",
      event_type: "pro_application_received",
      title: "Care Partner Application Received",
      body: "Your profile and verification documents are pending administrator review. Operational assignments unlock after approval.",
      delivery_status: "sent",
    });

    return NextResponse.json({ ok: true, professionalId }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Invalid application payload." },
      { status: 400 }
    );
  }
}
