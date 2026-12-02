import { z } from "zod";
export const enquiryTypes = [
  "Agricultural imports",
  "Agricultural exports",
  "Commodity procurement",
  "Supplier partnership",
  "Distribution partnership",
  "General business enquiry",
] as const;
const line = (max: number) =>
  z
    .string()
    .trim()
    .min(2, "Please enter at least 2 characters.")
    .max(max)
    .refine(
      (v) => !/[\r\n\x00-\x1f]/.test(v),
      "Please use a single line of text.",
    );
export const enquirySchema = z.object({
  fullName: line(120),
  companyName: line(160),
  email: z.string().trim().email("Enter a valid business email.").max(254),
  phone: z
    .string()
    .trim()
    .max(40)
    .regex(/^[+\d\s().-]*$/, "Enter a valid telephone number."),
  country: line(100),
  enquiryType: z.enum(enquiryTypes),
  product: z
    .string()
    .trim()
    .max(120)
    .refine(
      (v) => !/[\r\n\x00-\x1f]/.test(v),
      "Please use a single line of text.",
    ),
  message: z
    .string()
    .trim()
    .min(20, "Please include at least 20 characters about your enquiry.")
    .max(5000, "Please keep your message under 5,000 characters."),
  consent: z.literal(true, { error: "Please acknowledge the privacy policy." }),
  website: z.string().max(0, "Unable to accept this submission."),
  startedAt: z.number().int().positive(),
  submissionId: z.string().uuid(),
  turnstileToken: z.string().max(2048),
});
export type Enquiry = z.infer<typeof enquirySchema>;
