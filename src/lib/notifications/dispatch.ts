import "server-only";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";

interface DispatchNotificationParams {
  userId: string;
  email?: string | null;
  eventType: string;
  title: string;
  body: string;
  metadata?: Record<string, unknown>;
}

/**
 * Persists an in-app notification and dispatches an email via Resend when configured.
 * Gracefully records 'skipped_unconfigured' if email credentials are absent.
 */
export async function dispatchNotification({
  userId,
  email,
  eventType,
  title,
  body,
  metadata = {},
}: DispatchNotificationParams) {
  const admin = createSupabaseAdminClient();

  await admin.from("notifications").insert({
    user_id: userId,
    channel: "in_app",
    event_type: eventType,
    title,
    body,
    metadata,
    delivery_status: "sent",
  });

  if (!email) return;

  const resendKey = process.env.RESEND_API_KEY?.trim();
  const emailFrom =
    process.env.EMAIL_FROM?.trim() || "AGAPI Care <no-reply@agapicare.in>";

  if (!resendKey) {
    await admin.from("notifications").insert({
      user_id: userId,
      channel: "email",
      event_type: eventType,
      title,
      body,
      metadata,
      delivery_status: "skipped_unconfigured",
    });
    return;
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: emailFrom,
        to: [email],
        subject: title,
        text: `${body}\n\n— AGAPI Care Team (agapicare.in)`,
      }),
    });

    await admin.from("notifications").insert({
      user_id: userId,
      channel: "email",
      event_type: eventType,
      title,
      body,
      metadata,
      delivery_status: res.ok ? "sent" : "failed",
    });
  } catch {
    await admin.from("notifications").insert({
      user_id: userId,
      channel: "email",
      event_type: eventType,
      title,
      body,
      metadata,
      delivery_status: "failed",
    });
  }
}
