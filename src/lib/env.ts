/**
 * Centralized public environment helpers.
 * Never invent contact phone numbers, WhatsApp numbers, or production testimonials.
 */
export const publicEnv = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://agapicare.in",
  isDevSampleEnabled:
    process.env.NODE_ENV !== "production" &&
    process.env.NEXT_PUBLIC_ENABLE_DEV_SAMPLE_CONTENT === "true",
  supportPhone: process.env.NEXT_PUBLIC_SUPPORT_PHONE?.trim() || null,
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() || null,
  supportEmail: process.env.NEXT_PUBLIC_SUPPORT_EMAIL?.trim() || null,
  isPaymentTestMode:
    process.env.NEXT_PUBLIC_PAYMENT_TEST_MODE !== "false" ||
    (process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID ?? "").startsWith("rzp_test_"),
} as const;
