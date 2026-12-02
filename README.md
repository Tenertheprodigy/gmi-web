# GMI Agro Solutions Ltd

A complete corporate agricultural trading website built with Next.js App Router, TypeScript, Tailwind CSS, Framer Motion and Lucide. Designed for Vercel, with a server-side business enquiry endpoint and no database requirement.

## Run locally

Use Node.js 22 or newer (tested on Node 24) and pnpm 10.15.1.

```sh
corepack enable
corepack prepare pnpm@10.15.1 --activate
pnpm install --frozen-lockfile
cp .env.example .env.local
pnpm dev
```

Visit http://localhost:3000. On Windows PowerShell, use `pnpm.cmd` if execution policy blocks `pnpm.ps1`, and `Copy-Item .env.example .env.local` instead of `cp`. The repository uses a local pnpm store so installation does not depend on a writable global store.

The development catalogue shows all eight **clearly labelled proposed examples**. Production hides every product whose `confirmed` field is false. The default production page offers a sourcing enquiry instead of implying inventory. `SHOW_EXAMPLE_PRODUCTS=false` hides examples locally too; setting it true can never expose unconfirmed products in production.

## Pages

- `/`: editorial homepage, services, product preview, interactive trade map and guiding principles.
- `/about`: overview, mission, vision, objectives, responsible sourcing and registration.
- `/services`: four business services, with deep links from the homepage.
- `/products`: searchable, filterable catalogue; `/products/[slug]`: product details and quotation enquiry.
- `/global-trade`: intended transaction lifecycle and international trade settlement.
- `/contact`: business enquiries, with product/service preselection from links.
- `/compliance`, `/privacy`, `/terms`, `/corporate-information`: configurable corporate and legal content.
- `/image-credits`: photo sources and licences.
- Custom 404 and error pages, `/robots.txt`, `/sitemap.xml`, `/opengraph-image`, and `/icon.svg`.

## Configuration

`src/config/company.ts` is the central source for the legal name, RC number, country, mission, vision, principles and approval flags. Only the company name, registration number, country and business scope were supplied in the brief. They have not been independently verified. No employees, trade volumes, certifications, offices or partners have been invented.

| Variable                         | Purpose                                                                                                                                                               |
| -------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`           | Exact canonical website origin, with no trailing slash. Local default: `http://localhost:3000`. Used for canonical URLs, structured data and same-origin form checks. |
| `NEXT_PUBLIC_COMPANY_EMAIL`      | Verified public corporate contact email. Omitted from the website when empty.                                                                                         |
| `NEXT_PUBLIC_COMPANY_PHONE`      | Verified company telephone. Omitted when empty.                                                                                                                       |
| `NEXT_PUBLIC_COMPANY_ADDRESS`    | Verified registered/company office address. Omitted when empty.                                                                                                       |
| `SITE_LAUNCH_APPROVED`           | Set `true` only after the company approvals and configuration are complete. Enables indexing and sitemap entries; the build runs the launch gate.                     |
| `SHOW_EXAMPLE_PRODUCTS`          | Development-only example visibility. Never overrides production confirmation filtering.                                                                               |
| `EMAIL_PROVIDER`                 | `resend`, the supplied adapter.                                                                                                                                       |
| `RESEND_API_KEY`                 | Server-only API key with email sending permission.                                                                                                                    |
| `CONTACT_FROM_EMAIL`             | Provider-verified sender address.                                                                                                                                     |
| `CONTACT_TO_EMAIL`               | Company mailbox that receives enquiries.                                                                                                                              |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Public Cloudflare Turnstile site key.                                                                                                                                 |
| `TURNSTILE_SECRET_KEY`           | Server-only Turnstile secret.                                                                                                                                         |
| `TURNSTILE_EXPECTED_HOSTNAME`    | Exact hostname allowed by the server-side challenge verification, without protocol or path.                                                                           |

Never commit `.env.local`, API keys, mailbox credentials or documents. All `NEXT_PUBLIC_*` values are public and compiled into the client bundle. Rebuild after changing them. Server secrets must never use that prefix.

For Vercel preview deployments, set the preview scope of `NEXT_PUBLIC_SITE_URL` to the preview origin when testing the form. A form rendered at a different hostname is deliberately rejected. A temporary Vercel deployment URL does not substitute for the company’s confirmed production domain.

## Catalogue management

Edit `src/config/products.ts`. Each entry contains its slug, name, category, description, local image, alt text, requirements and confirmation status. All eight examples currently have `confirmed: false`.

1. Obtain written confirmation of each commodity to publish.
2. Replace proposed descriptions and general specification prompts with company-approved information.
3. Add packaging details only if confirmed; otherwise retain the enquiry wording.
4. Add the licensed image to `public/images/` and its source/licence to `src/config/image-credits.ts`.
5. Set `confirmed: true` only for approved products. This publishes its card, detail page, enquiry option and (after launch approval) sitemap entry.
6. Review the whole catalogue and set `company.review.productCatalogueApproved` to true. An intentionally empty confirmed catalogue is supported.

There are no invented prices, stock amounts or minimum orders. The catalogue’s six category filters include agricultural supplies, which can be populated after confirmation. Unpublished and unknown product URLs return 404 in production. Page metadata for proposed examples is always noindex.

## Contact form and email

The form sends JSON to `POST /api/contact`. Server validation uses Zod; it validates required fields, consent, size, length, email format, supported enquiry types and single-line fields. Client validation supplements rather than replaces server validation.

The endpoint checks the exact request origin and JSON content type, limits the streamed body to 16 KB, uses a honeypot and timing checks, and enforces a best-effort per-instance throttle. Turnstile is **required in production** and verified server-side, including the action and hostname. The in-memory throttle is not a global rate limit and resets on cold starts. Turnstile is the primary serverless anti-bot protection; for higher traffic, configure an appropriate Vercel firewall rule. No paid service is required for the base integration, but account quotas still apply.

To enable live delivery:

1. Configure a Resend account and verify a sending domain you control. Set the three email variables above and `EMAIL_PROVIDER=resend`.
2. Create a Cloudflare Turnstile widget restricted to the production hostname. Configure both keys and `TURNSTILE_EXPECTED_HOSTNAME`.
3. Set the exact canonical origin and rebuild.
4. Submit a genuine test enquiry from the deployed origin and confirm receipt in the company mailbox. Check spam folders and provider delivery events.

The adapter in `src/lib/email.ts` sends plain text, uses the visitor’s email only as `reply_to`, and adds a stable idempotency key. It requires a successful provider response containing a message ID before the UI reports acceptance. Acceptance by the provider **does not prove inbox delivery**, and the success text says so. Without configuration or on delivery failure, the form returns an error and does not pretend to save the enquiry. No enquiries are stored in a database or logged by the application. Network retries retain the submission reference to avoid duplicate messages within the provider’s idempotency window. After editing a request following an uncertain network result, reload the form to obtain a new reference if the provider rejects changed content under that reference.

The adapter is intentionally small. To support another provider, implement its acknowledgement handling in `src/lib/email.ts` and update `EMAIL_PROVIDER` validation and the privacy policy. Do not return success for an unacknowledged send. Review retention in the recipient mailbox and provider dashboard separately.

## Company and legal review before launch

All draft legal text lives in `src/config/legal.ts`; no legal text is hard-coded into page templates. It is a starter for review, not a representation that the company has implemented every procedure.

Outstanding information and actions:

- Verify legal name and registration particulars against corporate records.
- Supply the public corporate email, registered address, optional phone and owned domain.
- Confirm commodities, specifications, sourcing statements and any packaging options.
- Review and approve privacy terms, lawful bases, providers, transfer safeguards, retention periods, privacy contact, request handling and effective date.
- Review website terms, governing law, dispute arrangements and liability provisions.
- Confirm which compliance procedures are implemented and which remain commitments; designate owners and approve policies.
- Confirm provider accounts and email sender, configure anti-spam keys, and verify real mailbox receipt.

After review, update the approval flags in `company.ts`, replace draft legal text with approved wording, and set `SITE_LAUNCH_APPROVED=true`. Then run:

```sh
pnpm check:launch
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

The launch check intentionally fails with the supplied defaults and lists what is missing. Normal preview builds still succeed, remain noindex and publish no sitemap entries. If launch is marked approved, `pnpm build` fails when required approvals or configuration are missing. These checks establish configuration presence, not factual verification, legal approval or working provider credentials. A noindex directive is not access control: use Vercel Deployment Protection for private stakeholder review.

## Verification

```sh
pnpm typecheck
pnpm lint
pnpm test
pnpm exec playwright install chromium
pnpm test:e2e
pnpm build
pnpm start
```

`pnpm test` covers server validation, origin protection, honeypot and timing checks, payload limits, anti-spam verification, provider acknowledgement/failure, idempotency and production product filtering. Browser tests exercise desktop/mobile pages, catalogue filters, enquiries, navigation, trade-map interactions, overflow, errors and axe accessibility checks. Browser tests run against development so the example catalogue can be exercised. They stub email failure and do not send live email. `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` can point to an existing Chromium executable instead of downloading a browser. Production smoke checks should also verify that proposed product URLs return 404 and the contact endpoint fails closed if unconfigured.

For the default, unconfigured production build, run `pnpm start --port 3002` in one terminal and `node tests/production-smoke.mjs` in another. This verifies every main route, internal links, unpublished product 404s, noindex output, the Open Graph image, absence of browser console errors and honest rejection of an unconfigured enquiry. It uses the same optional Chromium executable variable as the browser suite. Its assertions intentionally assume the supplied pre-launch configuration.

## Vercel deployment and custom domain

1. Put this project in a Git repository and push it to your chosen host. Keep the lockfile and public image assets committed; exclude all environment secrets and generated folders.
2. Import the repository into Vercel. Select **Next.js**, Node 22 or newer, `pnpm install --frozen-lockfile` and `pnpm build`. Leave the output directory at the framework default. The contact API uses the Node runtime; static export is not appropriate.
3. Set environment variables separately for Preview and Production. Start with `SITE_LAUNCH_APPROVED=false` for stakeholder review. Do not enable example products in production.
4. Complete the review and launch checks above, then enable launch approval and redeploy. Test all navigation and verify a real enquiry receipt.
5. Add your owned domain under the Vercel project’s **Settings → Domains**. Apply the exact DNS records Vercel supplies at your DNS provider. Set a primary hostname and redirect alternate hostnames to it.
6. Update `NEXT_PUBLIC_SITE_URL` and the Turnstile hostname to match that primary HTTPS hostname; rebuild. Verify HTTPS, canonical links, Open Graph image, robots and sitemap at the final origin. Submit the sitemap to your preferred search engine tools after approval.

No hosting account or live domain was provided, so deployment is intentionally left to the configured Vercel project. No company messages are sent during automated tests.

## Design, assets and performance

The palette follows the brief: forest `#173D2B`, olive `#78865A`, cream `#F5F2E9`, gold `#C2A16B`, charcoal `#202722`. The original geometric sprout/field wordmark is code-native SVG. Headings use Libre Caslon Display and body copy uses DM Sans, bundled locally through Fontsource. Font licence files are distributed with their packages.

Photographs are hosted locally, optimized with Next Image, and credited on the website. See `src/config/image-credits.ts` for original source and licence links. The palm fruit image by Tommy Gustaviano Yeza is CC BY-SA 3.0; its resized/cropped adaptations remain under that licence. Other photos use the Unsplash or Pexels licences. Stock images do not represent company property, personnel, stock or operations. The hand-drawn trade map is deliberately illustrative and labels its routes accordingly.

To restore missing photo assets, run `pnpm exec tsx scripts/download-assets.ts` with internet access. The script skips existing files. All bundled assets are already included, so normal builds need no image-download step and no external font requests.

Motion respects reduced-motion preferences; navigation and map controls support keyboard use; forms have labels and announced status. Security headers restrict framing, MIME sniffing and unnecessary browser permissions. The CSP allows Next.js inline scripts and Cloudflare Turnstile; `unsafe-eval` is allowed only in development for framework tooling. No analytics or advertising integrations are included.

Implementation references: [Next.js documentation](https://nextjs.org/docs), [Resend email API](https://resend.com/docs/api-reference/emails/send-email), [Turnstile server-side validation](https://developers.cloudflare.com/turnstile/get-started/server-side-validation/), [Unsplash licence](https://unsplash.com/license), [Pexels licence](https://www.pexels.com/license/).
