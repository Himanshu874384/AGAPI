/**
 * Centralized public environment helpers.
 * Never invent contact phone numbers, WhatsApp numbers, or production testimonials.
 */
const RAW_SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://www.agapicare.in";

/**
 * Normalize apex https://agapicare.in -> https://www.agapicare.in so canonicals,
 * Open Graph URLs, robots.txt, and sitemap.xml match the preferred www domain.
 */
function normalizeSiteUrl(url: string): string {
  const cleaned = url.trim().replace(/\/+$/, "");
  try {
    const parsed = new URL(cleaned);
    if (
      parsed.hostname === "agapicare.in" ||
      parsed.hostname === "www.agapicare.in"
    ) {
      return "https://www.agapicare.in";
    }
    return parsed.origin;
  } catch {
    return "https://www.agapicare.in";
  }
}

export const publicEnv = {
  siteUrl: normalizeSiteUrl(RAW_SITE_URL),
  isDevSampleEnabled:
    process.env.NODE_ENV !== "production" &&
    process.env.NEXT_PUBLIC_ENABLE_DEV_SAMPLE_CONTENT === "true",
  supportPhone: process.env.NEXT_PUBLIC_SUPPORT_PHONE?.trim() || "+91 87438 42271",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() || "918743842271",
  supportEmail: process.env.NEXT_PUBLIC_SUPPORT_EMAIL?.trim() || null,
  isPaymentTestMode:
    process.env.NEXT_PUBLIC_PAYMENT_TEST_MODE !== "false" ||
    (process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID ?? "").startsWith("rzp_test_"),
} as const;
