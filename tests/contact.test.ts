import { test } from "node:test";
import assert from "node:assert/strict";
import { handleContact, verifyChallenge } from "../src/lib/contact-handler";
import { deliverEnquiry } from "../src/lib/email";
import type { Enquiry } from "../src/lib/enquiry-schema";
const now = Date.now();
const valid: Enquiry = {
  fullName: "Test Buyer",
  companyName: "Example Procurement",
  email: "buyer@example.com",
  phone: "",
  country: "Nigeria",
  enquiryType: "Commodity procurement",
  product: "Sesame seeds",
  message:
    "Please discuss sourcing specifications and proposed delivery requirements.",
  consent: true,
  website: "",
  startedAt: now - 5000,
  submissionId: "9b3f024c-646b-44f0-ae61-909eedbc472e",
  turnstileToken: "test",
};
const request = (body: unknown, origin = "http://localhost:3000") =>
  new Request("http://localhost:3000/api/contact", {
    method: "POST",
    headers: { origin, "content-type": "application/json" },
    body: JSON.stringify(body),
  });
const deps = {
  rateLimit: false,
  now: () => now,
  verify: async () => true,
  deliver: async () => ({ id: "receipt" }),
};
test("valid enquiry succeeds only after provider receipt", async () => {
  let called = false;
  const response = await handleContact(request(valid), {
    ...deps,
    deliver: async () => {
      called = true;
      return { id: "receipt" };
    },
  });
  assert.equal(response.status, 200);
  assert.equal(called, true);
  assert.match(
    (await response.json()).message,
    /accepted by our email delivery provider/,
  );
});
test("invalid input cannot reach provider", async () => {
  let called = false;
  const response = await handleContact(
    request({ ...valid, email: "invalid", message: "short" }),
    {
      ...deps,
      deliver: async () => {
        called = true;
        return { id: "receipt" };
      },
    },
  );
  assert.equal(response.status, 400);
  assert.equal(called, false);
  assert.ok((await response.json()).fields.email);
});
test("foreign origins are rejected", async () =>
  assert.equal(
    (await handleContact(request(valid, "https://other.example"), deps)).status,
    403,
  ));
test("honeypot does not produce a false success", async () =>
  assert.equal(
    (await handleContact(request({ ...valid, website: "spam" }), deps)).status,
    400,
  ));
test("too-fast submission is rejected", async () =>
  assert.equal(
    (await handleContact(request({ ...valid, startedAt: now }), deps)).status,
    400,
  ));
test("oversized payload is rejected", async () =>
  assert.equal(
    (
      await handleContact(
        request({ ...valid, message: "a".repeat(20000) }),
        deps,
      )
    ).status,
    413,
  ));
test("failed challenge cannot reach delivery", async () =>
  assert.equal(
    (
      await handleContact(request(valid), {
        ...deps,
        verify: async () => false,
      })
    ).status,
    400,
  ));
test("provider failure is reported honestly", async () => {
  const response = await handleContact(request(valid), {
    ...deps,
    deliver: async () => {
      throw new Error("Provider unavailable");
    },
  });
  assert.equal(response.status, 503);
  assert.match((await response.json()).error, /has not been saved/);
});
test("empty provider receipt cannot report success", async () =>
  assert.equal(
    (
      await handleContact(request(valid), {
        ...deps,
        deliver: async () => ({ id: "" }),
      })
    ).status,
    503,
  ));
test("header injection and missing acknowledgement are rejected", async () => {
  for (const patch of [
    { fullName: "Test\r\nBcc: other@example.com" },
    { consent: false },
  ])
    assert.equal(
      (await handleContact(request({ ...valid, ...patch }), deps)).status,
      400,
    );
});
test("provider adapter uses text, reply-to and stable idempotency", async () => {
  const old = { ...process.env };
  Object.assign(process.env, {
    RESEND_API_KEY: "unit-test-key",
    CONTACT_FROM_EMAIL: "sender@example.com",
    CONTACT_TO_EMAIL: "recipient@example.com",
  });
  try {
    const result = await deliverEnquiry(valid, async (_url, options) => {
      assert.equal(
        (options?.headers as Record<string, string>)["Idempotency-Key"],
        `enquiry-${valid.submissionId}`,
      );
      const payload = JSON.parse(String(options?.body));
      assert.equal(payload.reply_to, valid.email);
      assert.ok(payload.text.includes(valid.message));
      assert.equal(payload.html, undefined);
      return Response.json({ id: "provider-id" });
    });
    assert.equal(result.id, "provider-id");
    await assert.rejects(() =>
      deliverEnquiry(valid, async () =>
        Response.json({ error: "failed" }, { status: 500 }),
      ),
    );
    await assert.rejects(() =>
      deliverEnquiry(valid, async () => Response.json({})),
    );
  } finally {
    process.env = old;
  }
});
test("Turnstile verifies hostname and action", async () => {
  const old = { ...process.env };
  Object.assign(process.env, {
    TURNSTILE_SECRET_KEY: "test",
    TURNSTILE_EXPECTED_HOSTNAME: "example.com",
  });
  try {
    assert.equal(
      await verifyChallenge("test", async () =>
        Response.json({
          success: true,
          hostname: "example.com",
          action: "business-enquiry",
        }),
      ),
      true,
    );
    assert.equal(
      await verifyChallenge("test", async () =>
        Response.json({
          success: true,
          hostname: "wrong.example",
          action: "business-enquiry",
        }),
      ),
      false,
    );
    assert.equal(
      await verifyChallenge("test", async () =>
        Response.json({
          success: true,
          hostname: "example.com",
          action: "wrong-action",
        }),
      ),
      false,
    );
  } finally {
    process.env = old;
  }
});
test("production fails closed without anti-spam configuration", async () => {
  const old = { ...process.env };
  Object.assign(process.env, { NODE_ENV: "production" });
  delete process.env.TURNSTILE_SECRET_KEY;
  try {
    assert.equal((await handleContact(request(valid), deps)).status, 503);
  } finally {
    process.env = old;
  }
});
