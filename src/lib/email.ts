import type { Enquiry } from "./enquiry-schema";
export class DeliveryError extends Error {}
export async function deliverEnquiry(
  enquiry: Enquiry,
  fetcher: typeof fetch = fetch,
) {
  const {
    EMAIL_PROVIDER = "resend",
    RESEND_API_KEY,
    CONTACT_FROM_EMAIL,
    CONTACT_TO_EMAIL,
  } = process.env;
  if (
    EMAIL_PROVIDER !== "resend" ||
    !RESEND_API_KEY ||
    !CONTACT_FROM_EMAIL ||
    !CONTACT_TO_EMAIL
  )
    throw new DeliveryError("Email delivery is not configured.");
  const text = [
    "New business enquiry for GMI Agro Solutions Ltd",
    `Reference: ${enquiry.submissionId}`,
    `Name: ${enquiry.fullName}`,
    `Company: ${enquiry.companyName}`,
    `Email: ${enquiry.email}`,
    `Phone: ${enquiry.phone || "Not provided"}`,
    `Country: ${enquiry.country}`,
    `Enquiry: ${enquiry.enquiryType}`,
    `Product: ${enquiry.product || "Not specified"}`,
    "",
    enquiry.message,
  ].join("\n");
  const response = await fetcher("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${RESEND_API_KEY}`,
      "Content-Type": "application/json",
      "Idempotency-Key": `enquiry-${enquiry.submissionId}`,
    },
    body: JSON.stringify({
      from: CONTACT_FROM_EMAIL,
      to: [CONTACT_TO_EMAIL],
      reply_to: enquiry.email,
      subject: `Business enquiry: ${enquiry.enquiryType}`,
      text,
    }),
    signal: AbortSignal.timeout(12000),
  });
  if (!response.ok)
    throw new DeliveryError("The email provider did not accept the enquiry.");
  const result: unknown = await response.json();
  if (
    !result ||
    typeof result !== "object" ||
    !("id" in result) ||
    typeof result.id !== "string" ||
    !result.id
  )
    throw new DeliveryError("The provider did not return a receipt.");
  return { id: result.id };
}
