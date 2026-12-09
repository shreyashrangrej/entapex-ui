import { expect, type Page, test } from "@playwright/test";

const SLUGS = [
  "button",
  "switch",
  "checkbox",
  "slider",
  "tabs",
  "accordion",
  "dialog",
  "popover",
  "tooltip",
  "menu",
];

function collectErrors(page: Page) {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  return errors;
}

test("home: hero, live panel and component list", async ({ page }) => {
  const errors = collectErrors(page);
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(
    page.getByRole("main").getByRole("link", { name: "Browse components" }),
  ).toHaveAttribute("href", "/components");

  const review = page.getByRole("switch", { name: /Require review/ });
  await expect(review).toHaveAttribute("aria-checked", "false");
  await review.click();
  await expect(review).toHaveAttribute("aria-checked", "true");

  for (const slug of SLUGS) {
    await expect(page.locator(`main a[href="/components/${slug}"]`)).toHaveCount(1);
  }
  expect(errors).toEqual([]);
});

test("components index links every component", async ({ page }) => {
  await page.goto("/components");
  await expect(page.getByRole("heading", { level: 1, name: "Components" })).toBeVisible();
  for (const slug of SLUGS) {
    await expect(page.locator(`main a[href="/components/${slug}"]`)).toHaveCount(1);
  }
});

test("component page: live dialog and its source", async ({ page }) => {
  const errors = collectErrors(page);
  await page.goto("/components/dialog");
  await expect(page.getByRole("heading", { level: 1, name: "Dialog" })).toBeVisible();

  await page.getByRole("button", { name: "Publish release" }).click();
  await expect(page.getByRole("dialog", { name: "Publish v2.0?" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toBeHidden();

  await expect(page.locator("pre")).toContainText("export function DialogDemo");
  await page.getByRole("tab", { name: "Component" }).click();
  await expect(page.locator("pre")).toContainText("@ui-sdk/react/dialog");
  expect(errors).toEqual([]);
});

test("unknown component is a 404", async ({ page }) => {
  const response = await page.goto("/components/nope");
  expect(response?.status()).toBe(404);
});

test("theme toggle switches dark mode", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/");
  const html = page.locator("html");
  await expect(html).not.toHaveClass(/dark/);
  await page.getByRole("button", { name: "Toggle dark mode" }).click();
  await expect(html).toHaveClass(/dark/);
});

test("reduced motion turns transitions off", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/components/switch");
  const duration = await page
    .getByRole("switch", { name: "Wi-Fi" })
    .evaluate((el) => getComputedStyle(el).transitionDuration);
  expect(Number.parseFloat(duration)).toBeLessThan(0.001);
});

test("no horizontal scroll at phone width", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  for (const path of ["/", "/components", "/components/menu"]) {
    await page.goto(path);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow, path).toBeLessThanOrEqual(0);
  }
});
