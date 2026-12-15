import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { UserRole, VerificationStatus } from "@/types/domain";

export interface AppSessionContext {
  authUserId: string;
  email: string;
  fullName: string;
  phone: string | null;
  role: UserRole;
  customerProfileId: string | null;
  professionalProfile: {
    id: string;
    service_category: string;
    verification_status: VerificationStatus;
    is_available: boolean;
  } | null;
  adminProfile: {
    id: string;
    admin_role: "operations_manager" | "super_admin";
    is_active: boolean;
  } | null;
}

export async function getSessionContext(): Promise<AppSessionContext | null> {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  const { data: appUser } = await supabase
    .from("users")
    .select("id, role, full_name, email, phone, is_active")
    .eq("id", user.id)
    .maybeSingle();

  if (!appUser || !appUser.is_active) {
    return null;
  }

  const [{ data: customer }, { data: professional }, { data: admin }] =
    await Promise.all([
      supabase
        .from("customer_profiles")
        .select("id")
        .eq("user_id", user.id)
        .maybeSingle(),
      supabase
        .from("care_professionals")
        .select("id, service_category, verification_status, is_available")
        .eq("user_id", user.id)
        .maybeSingle(),
      supabase
        .from("admin_users")
        .select("id, admin_role, is_active")
        .eq("user_id", user.id)
        .eq("is_active", true)
        .maybeSingle(),
    ]);

  return {
    authUserId: user.id,
    email: appUser.email,
    fullName: appUser.full_name,
    phone: appUser.phone,
    role: appUser.role as UserRole,
    customerProfileId: customer?.id ?? null,
    professionalProfile: professional ?? null,
    adminProfile: admin ?? null,
  };
}

export async function requireAuthenticatedSession(redirectTo = "/login") {
  const session = await getSessionContext();
  if (!session) {
    redirect(redirectTo);
  }
  return session;
}

export async function requireAdminSession() {
  const session = await requireAuthenticatedSession("/login?next=/admin");
  if (!session.adminProfile || !session.adminProfile.is_active) {
    redirect("/dashboard");
  }
  return session;
}

export async function requireProfessionalSession() {
  const session = await requireAuthenticatedSession("/login?next=/pro");
  if (!session.professionalProfile) {
    redirect("/pro/apply");
  }
  return session;
}
