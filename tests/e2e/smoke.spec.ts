import { test, expect } from "@playwright/test";

const CORE_ROUTES = [
  "/",
  "/about",
  "/about/management",
  "/about/principal-message",
  "/academics",
  "/academics/pre-university",
  "/admissions",
  "/faculty",
  "/facilities",
  "/achievements",
  "/gallery",
  "/news-events",
  "/contact",
  "/privacy-policy",
];

test.describe("core routes & responsive smoke checks", () => {
  for (const route of CORE_ROUTES) {
    test(`renders ${route} without horizontal overflow`, async ({ page }) => {
      const response = await page.goto(route);
      expect(response?.status()).toBe(200);
      await expect(page.locator("h1").first()).toBeVisible();

      const hasOverflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth + 1
      );
      expect(hasOverflow).toBe(false);
    });
  }

  test("returns 404 for unknown routes and draft notice slugs", async ({ page }) => {
    const missing = await page.goto("/this-page-does-not-exist");
    expect(missing?.status()).toBe(404);

    const draft = await page.goto("/news-events/draft-notice-hidden");
    expect(draft?.status()).toBe(404);
  });

  test("language script mount slot exists on desktop header", async ({ page, isMobile }) => {
    test.skip(isMobile, "Desktop top bar slot check");
    await page.goto("/");
    await expect(page.locator("#language-switcher-slot")).toBeVisible();
  });

  test("gallery lightbox opens and closes with Escape", async ({ page }) => {
    await page.goto("/gallery");
    const firstTrigger = page.getByRole("button", { name: /Open lightbox for/i }).first();
    await firstTrigger.click();
    await expect(page.locator(".yarl__root")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.locator(".yarl__root")).toBeHidden();
  });
});
