import { createHash } from "node:crypto";
import { enquirySchema, type Enquiry } from "./enquiry-schema";
import { deliverEnquiry } from "./email";
const attempts = new Map<string, { count: number; until: number }>();
const maxBytes = 16_384;
const json = (body: unknown, status = 200) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
async function readBoundedJson(request: Request) {
  if (Number(request.headers.get("content-length") || 0) > maxBytes)
    throw new Error("too-large");
  const reader = request.body?.getReader();
  if (!reader) throw new Error("invalid-json");
  let bytes = 0;
  const chunks: Uint8Array[] = [];
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    bytes += value.byteLength;
    if (bytes > maxBytes) {
      await reader.cancel();
      throw new Error("too-large");
    }
    chunks.push(value);
  }
  const buffer = new Uint8Array(bytes);
  let offset = 0;
  for (const chunk of chunks) {
    buffer.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return JSON.parse(new TextDecoder().decode(buffer));
}
export async function verifyChallenge(
  token: string,
  fetcher: typeof fetch = fetch,
) {
  const production = process.env.NODE_ENV === "production";
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return !production;
  if (!token) return false;
  const response = await fetcher(
    "https://challenges.cloudflare.com/turnstile/v0/siteverify",
    {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ secret, response: token }),
      signal: AbortSignal.timeout(10000),
    },
  );
  if (!response.ok) return false;
  const result = (await response.json()) as {
    success?: boolean;
    hostname?: string;
    action?: string;
  };
  const expected = process.env.TURNSTILE_EXPECTED_HOSTNAME;
  return (
    result.success === true &&
    result.action === "business-enquiry" &&
    (!production || Boolean(expected)) &&
    (!expected || result.hostname === expected)
  );
}
type Dependencies = {
  deliver?: (enquiry: Enquiry) => Promise<{ id: string }>;
  verify?: (token: string) => Promise<boolean>;
  now?: () => number;
  rateLimit?: boolean;
};
export async function handleContact(
  request: Request,
  dependencies: Dependencies = {},
) {
  const origin = request.headers.get("origin");
  let expected: string;
  try {
    expected = new URL(
      process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
    ).origin;
  } catch {
    return json({ error: "Enquiries are temporarily unavailable." }, 503);
  }
  if (origin !== expected)
    return json({ error: "This request is not permitted." }, 403);
  if (
    !request.headers
      .get("content-type")
      ?.toLowerCase()
      .startsWith("application/json")
  )
    return json({ error: "Expected a JSON enquiry." }, 415);
  const now = (dependencies.now || Date.now)();
  if (dependencies.rateLimit !== false) {
    // Best-effort per-instance backstop. Production's required single-use Turnstile is the distributed anti-bot control.
    for (const [key, value] of attempts)
      if (value.until <= now) attempts.delete(key);
    const rawIp = process.env.VERCEL
      ? request.headers.get("x-vercel-forwarded-for")
      : null;
    const key = createHash("sha256")
      .update(rawIp || "local")
      .digest("hex");
    const record = attempts.get(key);
    if (record && record.count >= 5)
      return json(
        {
          error:
            "Too many attempts. Please wait 10 minutes before trying again.",
        },
        429,
      );
    if (!record && attempts.size >= 10000)
      return json(
        { error: "Enquiries are busy. Please try again shortly." },
        429,
      );
    attempts.set(key, {
      count: (record?.count || 0) + 1,
      until: record?.until || now + 600000,
    });
  }
  let data: unknown;
  try {
    data = await readBoundedJson(request);
  } catch (error) {
    return json(
      {
        error:
          error instanceof Error && error.message === "too-large"
            ? "Your enquiry is too large."
            : "We could not read this enquiry.",
      },
      error instanceof Error && error.message === "too-large" ? 413 : 400,
    );
  }
  const parsed = enquirySchema.safeParse(data);
  if (!parsed.success)
    return json(
      {
        error: "Please check the highlighted fields.",
        fields: parsed.error.flatten().fieldErrors,
      },
      400,
    );
  const enquiry = parsed.data;
  if (now - enquiry.startedAt < 2000 || now - enquiry.startedAt > 86400000)
    return json(
      {
        error:
          "Please reload the page and take a moment to complete your enquiry.",
      },
      400,
    );
  if (
    process.env.NODE_ENV === "production" &&
    (!process.env.TURNSTILE_SECRET_KEY ||
      !process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ||
      !process.env.TURNSTILE_EXPECTED_HOSTNAME)
  )
    return json(
      {
        error:
          "Online enquiries are not yet available. Please use the verified company contact details if shown.",
      },
      503,
    );
  try {
    if (
      !(await (dependencies.verify || verifyChallenge)(enquiry.turnstileToken))
    )
      return json({ error: "Please complete the security check again." }, 400);
  } catch {
    return json(
      {
        error:
          "The security check is temporarily unavailable. Please try again.",
      },
      503,
    );
  }
  try {
    const receipt = await (dependencies.deliver || deliverEnquiry)(enquiry);
    if (!receipt.id) throw new Error("No receipt");
    return json(
      {
        message:
          "Your enquiry has been accepted by our email delivery provider for sending to GMI Agro Solutions Ltd. Inbox delivery is not yet confirmed.",
        reference: enquiry.submissionId,
      },
      200,
    );
  } catch {
    return json(
      {
        error:
          "We could not send your enquiry. It has not been saved. Please try again later or use the verified company contact details if shown.",
      },
      503,
    );
  }
}
