import { loadEnvConfig } from "@next/env";
loadEnvConfig(process.cwd());
async function main() {
  if (
    process.argv.includes("--if-approved") &&
    process.env.SITE_LAUNCH_APPROVED !== "true"
  ) {
    console.log(
      "Building a noindex preview. Run pnpm check:launch before public launch.",
    );
    return;
  }
  const { company, siteUrl } = await import("../src/config/company");
  const checks: [string, boolean][] = [
    ["Approved company details", company.review.companyDetailsApproved],
    ["Approved legal content", company.review.legalContentApproved],
    [
      "Reviewed product catalogue (may be intentionally empty)",
      company.review.productCatalogueApproved,
    ],
    ["Verified company email", Boolean(company.email)],
    ["Verified company address", Boolean(company.address)],
    [
      "Public HTTPS canonical origin",
      /^https:\/\/(?!localhost|127\.0\.0\.1|example\.)[^/]+$/.test(siteUrl),
    ],
    [
      "Configured email provider",
      process.env.EMAIL_PROVIDER === "resend" &&
        Boolean(
          process.env.RESEND_API_KEY &&
          process.env.CONTACT_FROM_EMAIL &&
          process.env.CONTACT_TO_EMAIL,
        ),
    ],
    [
      "Configured production Turnstile",
      Boolean(
        process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY &&
        process.env.TURNSTILE_SECRET_KEY &&
        process.env.TURNSTILE_EXPECTED_HOSTNAME,
      ),
    ],
    ["Public launch flag", process.env.SITE_LAUNCH_APPROVED === "true"],
  ];
  let failed = false;
  for (const [label, passes] of checks) {
    console.log(`${passes ? "PASS" : "NEEDS REVIEW"}: ${label}`);
    if (!passes) failed = true;
  }
  if (failed) process.exitCode = 1;
}
main();
