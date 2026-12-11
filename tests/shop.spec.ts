import { test, expect } from "@playwright/test";
import { checkout, products, shop, validForm } from "../catalog";

test("checkout rejects unapproved links and mixed payment modes", () => {
  const product = {
    ...products[0],
    available: true,
    stripe: "https://buy.stripe.com/test_abc",
  };
  const settings = {
    ...shop,
    mode: "live" as const,
    approved: true,
    email: "studio@example.com",
    form: "https://forms.gle/abc",
  };
  expect(checkout(product, { ...shop, mode: "off" })).toBe("");
  expect(checkout(product, settings)).toBe("");
  expect(checkout(product, { ...shop, mode: "test" })).toBe(product.stripe);
  product.stripe = "https://buy.stripe.com/xyz";
  expect(checkout(product, { ...settings, mode: "test" })).toBe("");
  expect(checkout(product, settings)).toBe(product.stripe);
  expect(checkout(product, { ...settings, approved: false })).toBe("");
  expect(checkout(product, { ...settings, email: "" })).toBe("");
  expect(checkout({ ...product, available: false }, settings)).toBe("");
  expect(
    checkout(
      { ...product, stripe: "https://buy.stripe.com.fake/abc" },
      settings,
    ),
  ).toBe("");
  expect(validForm("https://docs.google.com/forms/d/e/abc/viewform")).toBe(
    true,
  );
  expect(validForm("https://forms.gle.fake/abc")).toBe(false);
});
for (const width of [390, 1440]) {
  test("shopping and invitation at " + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/");
    await expect(page.locator("h1")).toBeVisible();
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(width);
    if (width < 500) await page.locator("#menu").click();
    await page.locator('nav a[href="#faq"]').click();
    await page.locator("#faq summary").first().click();
    await expect(page.locator("#faq p").first()).toBeVisible();
    await page.getByText("Shop invitations").click();
    await expect(page).toHaveURL(/#collection$/);
    const link = checkout(products[0]);
    if (link) {
      await expect(
        page.locator(".product").first().locator("a.outline"),
      ).toHaveAttribute("href", link);
    } else {
      await expect(
        page.locator(".product").first().locator("button"),
      ).toBeDisabled();
      await expect(
        page.locator(".product").first().locator('a[href*="stripe.com"]'),
      ).toHaveCount(0);
    }
    await page.locator(".product .btn").first().click();
    await page.getByRole("button", { name: "Open invitation" }).click();
    await expect(page.locator("#clock")).toContainText("days");
    await page.locator("#music").click();
    await expect(page.locator("#music")).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    await page.locator("#music").click();
    await page.locator("#gallery").click();
    await expect(page.locator("#gallery img")).toHaveAttribute(
      "src",
      "/portrait.webp",
    );
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(width);
    await page.getByText("Return to collection").click();
    await expect(page.locator("#collection")).toBeInViewport();
  });
}
test("direct visits cannot confirm payment", async ({ page }) => {
  await page.goto("/welcome");
  await expect(page.getByText(/does not confirm payment/)).toBeVisible();
  await expect(page.locator('a[href*="forms"]')).toHaveCount(
    shop.mode === "live" && shop.approved && validForm(shop.form) ? 1 : 0,
  );
});
