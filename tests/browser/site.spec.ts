import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
test("homepage renders without errors, overflow or inaccessible content", async ({
  page,
}, testInfo) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Connecting agriculture",
  );
  await page.evaluate(() => document.fonts.ready);
  await expect(page.locator(".hero img")).toHaveJSProperty("complete", true);
  await expect
    .poll(() =>
      page
        .locator(".hero img")
        .evaluate((image: HTMLImageElement) => image.naturalWidth),
    )
    .toBeGreaterThan(0);
  for (const image of await page.locator("main img").all()) {
    await image.scrollIntoViewIfNeeded();
    await expect
      .poll(() =>
        image.evaluate((element: HTMLImageElement) => element.naturalWidth),
      )
      .toBeGreaterThan(0);
  }
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await page.evaluate(async () => {
    await Promise.all(
      Array.from(document.images).map((image) =>
        image.decode().catch(() => undefined),
      ),
    );
  });
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
  await page.screenshot({
    path: `test-results/home-${testInfo.project.name}.png`,
    fullPage: true,
  });
  await page.screenshot({
    path: `test-results/home-viewport-${testInfo.project.name}.png`,
  });
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  expect(results.violations).toEqual([]);
  expect(errors).toEqual([]);
});
test("catalogue search, filters and product enquiries work", async ({
  page,
}) => {
  await page.goto("/products");
  await expect(page.locator(".product-card")).toHaveCount(8);
  await page.getByRole("searchbox", { name: "Search products" }).fill("sesame");
  await expect(page.locator(".product-card")).toHaveCount(1);
  await page.getByRole("button", { name: "Clear search" }).click();
  await page.getByRole("button", { name: "Nuts", exact: true }).click();
  await expect(page.locator(".product-card")).toHaveCount(1);
  await page.getByRole("link", { name: "View Cashew nuts" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Cashew nuts",
  );
  await page
    .getByRole("link", { name: "Request a Quotation", exact: true })
    .click();
  await expect(page.getByLabel("Product of interest (optional)")).toHaveValue(
    "Cashew nuts",
  );
  await expect(page.getByLabel("Enquiry type")).toHaveValue(
    "Commodity procurement",
  );
});
test("empty search can be reset", async ({ page }) => {
  await page.goto("/products");
  await page.getByRole("searchbox").fill("does-not-exist");
  await expect(
    page.getByRole("heading", { name: "No matching products" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Clear filters" }).click();
  await expect(page.locator(".product-card")).toHaveCount(8);
});
test("trade map responds to region selection", async ({ page }) => {
  await page.goto("/global-trade");
  await page.getByRole("button", { name: "Asia", exact: true }).click();
  await expect(
    page.getByRole("button", { name: "Asia", exact: true }),
  ).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator(".map-description")).toContainText("Asian markets");
});
test("corporate pages return successfully", async ({ page }) => {
  for (const path of [
    "/about",
    "/services",
    "/privacy",
    "/terms",
    "/compliance",
    "/corporate-information",
    "/image-credits",
  ]) {
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page.locator("h1")).toBeVisible();
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    ).toBe(true);
  }
});
test("contact page is accessible and provider failure never reports success", async ({
  page,
}) => {
  await page.goto("/contact");
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  expect(results.violations).toEqual([]);
  await page.getByLabel("Full name").fill("Test Buyer");
  await page.getByLabel("Company name").fill("Example Procurement");
  await page.getByLabel("Business email").fill("buyer@example.com");
  await page.getByLabel("Country", { exact: false }).fill("Nigeria");
  await page
    .getByLabel("Your message")
    .fill(
      "This is a test enquiry about agricultural procurement specifications.",
    );
  await page.getByRole("checkbox").check();
  await page.route("**/api/contact", (route) =>
    route.fulfill({
      status: 503,
      contentType: "application/json",
      body: JSON.stringify({
        error: "We could not send your enquiry. It has not been saved.",
      }),
    }),
  );
  await page.getByRole("button", { name: "Send Business Enquiry" }).click();
  await expect(
    page.getByRole("form", { name: "Business enquiry" }).getByRole("alert"),
  ).toContainText("has not been saved");
  await expect(page.locator(".form-status.success")).toHaveCount(0);
});
test("navigation and not-found handling work", async ({ page }, testInfo) => {
  await page.goto("/");
  if (testInfo.project.name === "mobile") {
    await page.getByRole("button", { name: "Open navigation" }).click();
    await expect(
      page.getByRole("navigation", { name: "Mobile navigation" }),
    ).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(
      page.getByRole("navigation", { name: "Mobile navigation" }),
    ).toHaveCount(0);
    await page.getByRole("button", { name: "Open navigation" }).click();
    await page
      .getByRole("navigation", { name: "Mobile navigation" })
      .getByRole("link", { name: "About Us" })
      .click();
  } else {
    await page
      .getByRole("navigation", { name: "Main navigation" })
      .getByRole("link", { name: "About Us" })
      .click();
  }
  await expect(page).toHaveURL(/\/about$/);
  const response = await page.goto("/not-a-real-page");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("link", { name: "Return Home" })).toBeVisible();
});
