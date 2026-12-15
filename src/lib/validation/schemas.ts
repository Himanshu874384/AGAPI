import { z } from "zod";
import { isValidIndianPinCode, normalizeIndianPhone } from "@/lib/utils";

export const indianPhoneSchema = z
  .string()
  .trim()
  .transform((val, ctx) => {
    const normalized = normalizeIndianPhone(val);
    if (!normalized) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Enter a valid 10-digit Indian mobile number (+91).",
      });
      return z.NEVER;
    }
    return normalized;
  });

export const pinCodeSchema = z
  .string()
  .trim()
  .refine(isValidIndianPinCode, "Enter a valid 6-digit Indian PIN code.");

export const registerSchema = z.object({
  fullName: z.string().trim().min(2, "Full name is required.").max(100),
  email: z.string().trim().email("Enter a valid email address."),
  phone: indianPhoneSchema,
  cityOfResidence: z.string().trim().max(80).optional(),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters long.")
    .max(72),
  consentAccepted: z.literal(true, {
    errorMap: () => ({
      message: "You must accept the Privacy Policy and Terms & Conditions.",
    }),
  }),
});

export const elderlyProfileSchema = z.object({
  fullName: z.string().trim().min(2, "Elderly member's full name is required.").max(100),
  age: z.coerce
    .number()
    .int()
    .min(50, "Age must be 50 or older.")
    .max(120, "Enter a valid age."),
  gender: z.enum(["Female", "Male", "Other", "Prefer not to say"]).optional(),
  phone: z
    .string()
    .trim()
    .optional()
    .transform((v) => (v ? normalizeIndianPhone(v) ?? v : undefined)),
  relationshipToCustomer: z.string().trim().min(2).max(50),
  mobilityNotes: z.string().trim().max(500).optional(),
  carePreferences: z.string().trim().max(500).optional(),
  emergencyContactName: z
    .string()
    .trim()
    .min(2, "Emergency contact name is required.")
    .max(100),
  emergencyContactPhone: indianPhoneSchema,
  emergencyContactRelation: z.string().trim().max(50).optional(),
});

export const addressSchema = z.object({
  label: z.string().trim().min(2, "Address label is required.").max(60),
  addressLine1: z.string().trim().min(5, "House/street address is required.").max(200),
  addressLine2: z.string().trim().max(200).optional(),
  landmark: z.string().trim().max(120).optional(),
  city: z.string().trim().min(2).max(60).default("Kanpur"),
  state: z.string().trim().min(2).max(60).default("Uttar Pradesh"),
  pinCode: pinCodeSchema,
});

export const bookingCreateSchema = z.object({
  serviceId: z.string().uuid("Select a valid service."),
  pricingId: z.string().uuid("Select a valid pricing tier."),
  elderlyProfileId: z.string().uuid("Select an elderly family profile."),
  addressId: z.string().uuid("Select a valid Kanpur service address."),
  preferredDate: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Select a valid preferred date."),
  preferredTimeSlot: z.string().trim().min(3, "Select a preferred time slot.").max(80),
  requirementsSummary: z
    .string()
    .trim()
    .min(10, "Please share brief service requirements (at least 10 characters).")
    .max(1000),
  specialInstructions: z.string().trim().max(1000).optional(),
  prescriptionStoragePath: z.string().trim().max(400).optional(),
  consentAccepted: z.literal(true, {
    errorMap: () => ({
      message: "Please confirm elder-care coordination consent before submitting.",
    }),
  }),
});

export const supportRequestSchema = z.object({
  name: z.string().trim().min(2, "Name is required.").max(100),
  phone: z.string().trim().min(8, "Phone number is required.").max(25),
  email: z.string().trim().email("Enter a valid email.").optional().or(z.literal("")),
  requestType: z.enum(["general_query", "booking_help", "cancellation", "feedback"]),
  bookingReference: z.string().trim().max(40).optional(),
  message: z.string().trim().min(10, "Please describe how we can help.").max(2000),
});
