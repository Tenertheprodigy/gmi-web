import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import { chromium } from "@playwright/test";

const base = process.env.SMOKE_URL || "http://localhost:3002";
const browser = await chromium.launch({
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH,
});
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
const errors = [];
page.on("pageerror", (error) => errors.push(error.message));
page.on("console", (message) => {
  if (message.type() === "error") errors.push(message.text());
});
await mkdir("test-results", { recursive: true });
try {
  const routes = [
    "/",
    "/about",
    "/services",
    "/products",
    "/global-trade",
    "/contact",
    "/privacy",
    "/terms",
    "/compliance",
    "/corporate-information",
    "/image-credits",
  ];
  const links = new Set();
  for (const route of routes) {
    const response = await page.goto(`${base}${route}`);
    assert.equal(response.status(), 200, route);
    assert.equal(
      await page.locator("h1").count(),
      1,
      `${route} must have one main heading`,
    );
    assert.equal(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      true,
      `Overflow: ${route}`,
    );
    const pageLinks = await page
      .locator('a[href^="/"]')
      .evaluateAll((elements) =>
        elements.map((element) => element.getAttribute("href").split("#")[0]),
      );
    for (const link of pageLinks) links.add(link);
    if (route === "/products")
      assert.equal(
        await page.locator(".product-card").count(),
        0,
        "Unconfirmed products must be hidden in this unconfigured production build",
      );
    console.log(`PASS production page: ${route}`);
  }
  for (const link of links) {
    const response = await fetch(`${base}${link}`);
    assert.equal(response.status, 200, `Broken internal link: ${link}`);
  }
  for (const route of ["/products/sesame-seeds", "/not-a-page"])
    assert.equal((await fetch(`${base}${route}`)).status, 404);
  assert.match(
    await (await fetch(`${base}/robots.txt`)).text(),
    /Disallow: \//,
  );
  assert.doesNotMatch(
    await (await fetch(`${base}/sitemap.xml`)).text(),
    /<loc>/,
  );
  const og = await fetch(`${base}/opengraph-image`);
  assert.equal(og.status, 200);
  assert.match(og.headers.get("content-type"), /image\/png/);
  const api = await fetch(`${base}/api/contact`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      origin: "http://localhost:3000",
    },
    body: JSON.stringify({
      fullName: "Test Buyer",
      companyName: "Example Company",
      email: "test@example.com",
      phone: "",
      country: "Nigeria",
      enquiryType: "Commodity procurement",
      product: "",
      message: "Local validation test, no external email is to be sent.",
      consent: true,
      website: "",
      startedAt: Date.now() - 5000,
      submissionId: crypto.randomUUID(),
      turnstileToken: "",
    }),
  });
  assert.equal(
    api.status,
    503,
    "An unconfigured production endpoint must fail closed",
  );
  assert.equal((await api.json()).reference, undefined);
  assert.deepEqual(errors, [], "Production console must have no errors");
  console.log(
    `PASS ${links.size} internal links, unpublished products, 404, robots, sitemap, Open Graph, unconfigured enquiry rejection, and console checks.`,
  );
} finally {
  await browser.close();
}
