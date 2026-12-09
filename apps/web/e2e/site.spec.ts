import { expect, type Page, test } from "@playwright/test";

// 54 registry slugs covering all 55 @ui-sdk/react primitives (`input` pairs Input & Field).
const EXPECTED_COMPONENTS = 54;

const EXAMPLE_ROUTES = [
  "/examples/dashboard",
  "/examples/authentication",
  "/examples/settings",
  "/examples/tasks",
];

function collectErrors(page: Page) {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  return errors;
}

async function getRegistrySlugs(page: Page): Promise<string[]> {
  await page.goto("/components");
  await expect(page.getByRole("heading", { level: 1, name: "Components" })).toBeVisible();
  const hrefs = await page
    .locator('main a[href^="/components/"]')
    .evaluateAll((links) => links.map((link) => link.getAttribute("href") ?? ""));
  return [...new Set(hrefs.map((href) => href.replace("/components/", "")).filter(Boolean))];
}

test("home: hero, live panel and component list", async ({ page }) => {
  const errors = collectErrors(page);
  const slugs = await getRegistrySlugs(page);
  expect(slugs).toHaveLength(EXPECTED_COMPONENTS);

  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(
    page.getByRole("main").getByRole("link", { name: "Browse components" }),
  ).toHaveAttribute("href", "/components");

  const review = page.getByRole("switch", { name: /Require review/ });
  await expect(review).toHaveAttribute("aria-checked", "false");
  await review.click();
  await expect(review).toHaveAttribute("aria-checked", "true");

  for (const slug of slugs) {
    await expect(page.locator(`main a[href="/components/${slug}"]`)).toHaveCount(1);
  }
  expect(errors).toEqual([]);
});

test("components index links every component", async ({ page }) => {
  const errors = collectErrors(page);
  const slugs = await getRegistrySlugs(page);
  expect(slugs).toHaveLength(EXPECTED_COMPONENTS);

  for (const slug of slugs) {
    await expect(page.locator(`main a[href="/components/${slug}"]`)).toHaveCount(1);
  }
  expect(errors).toEqual([]);
});

test("component page: live dialog, highlighted source and copy", async ({ page }) => {
  const errors = collectErrors(page);
  await page.goto("/components/dialog");
  await expect(page.getByRole("heading", { level: 1, name: "Dialog" })).toBeVisible();

  await page.getByRole("button", { name: "Publish release" }).click();
  await expect(page.getByRole("dialog", { name: "Publish v2.0?" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toBeHidden();

  const usagePanel = page.getByRole("tabpanel", { name: "Usage" });
  await expect(usagePanel.locator("pre")).toContainText("export function DialogDemo");
  expect(await usagePanel.locator("pre.shiki span").count()).toBeGreaterThan(5);
  const usageCopy = usagePanel.locator('button[aria-label^="Copy"]');
  await expect(usageCopy).toBeVisible();
  await usageCopy.click();

  await page.getByRole("tab", { name: "Component" }).click();
  const componentPanel = page.getByRole("tabpanel", { name: "Component" });
  await expect(componentPanel.locator("pre")).toContainText("@ui-sdk/react/dialog");
  expect(await componentPanel.locator("pre.shiki span").count()).toBeGreaterThan(5);
  const componentCopy = componentPanel.locator('button[aria-label^="Copy"]');
  await expect(componentCopy).toBeVisible();
  await componentCopy.click();
  expect(errors).toEqual([]);
});

test("unknown component shows the not-found page", async ({ page }) => {
  await page.goto("/components/nope");
  await expect(page.getByRole("heading", { name: "404" })).toBeVisible();
  await expect(page.getByText("This page could not be found.")).toBeVisible();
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

test("customizer sets Compact style and radius 0 and shrinks buttons", async ({ page }) => {
  const errors = collectErrors(page);
  await page.goto("/components/button");

  const saveButton = page.getByRole("button", { name: "Save changes" });
  const beforeHeight = await saveButton.evaluate((el) => el.getBoundingClientRect().height);

  await page.getByRole("button", { name: "Customize" }).click();
  await page.locator("label", { hasText: "Compact" }).click();
  await page.getByRole("radio", { name: "0", exact: true }).click();

  const html = page.locator("html");
  await expect(html).toHaveAttribute("data-style", "compact");
  await expect(html).toHaveAttribute("data-radius", "0");

  const afterHeight = await saveButton.evaluate((el) => el.getBoundingClientRect().height);
  expect(afterHeight).toBeLessThan(beforeHeight);

  // Persists across a reload.
  await page.reload();
  await expect(html).toHaveAttribute("data-style", "compact");
  await expect(html).toHaveAttribute("data-radius", "0");
  expect(errors).toEqual([]);
});

test("examples gallery links every screen and each renders on desktop and phone", async ({
  page,
}) => {
  const errors = collectErrors(page);
  await page.goto("/examples");
  await expect(page.getByRole("heading", { level: 1, name: "Examples" })).toBeVisible();

  for (const href of EXAMPLE_ROUTES) {
    await expect(page.locator(`main a[href="${href}"]`).first()).toBeVisible();
  }

  for (const href of EXAMPLE_ROUTES) {
    await page.goto(href);
    await expect(page.locator("main h2").first()).toBeVisible();
  }

  await page.setViewportSize({ width: 375, height: 812 });
  for (const href of ["/examples", ...EXAMPLE_ROUTES]) {
    await page.goto(href);
    await expect(page.locator("main h2").first()).toBeVisible();
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow, href).toBeLessThanOrEqual(0);
  }
  expect(errors).toEqual([]);
});

test("big-screen shell aligns header, content and footer edges at 1920 px", async ({ page }) => {
  await page.setViewportSize({ width: 1920, height: 1080 });

  for (const path of ["/", "/components", "/components/dialog", "/examples"]) {
    await page.goto(path);
    const edges = await page.evaluate(() => {
      const inner = (el: Element | null) => {
        if (!el) return null;
        const rect = el.getBoundingClientRect();
        const cs = getComputedStyle(el);
        return {
          left: rect.left + Number.parseFloat(cs.paddingLeft),
          right: rect.right - Number.parseFloat(cs.paddingRight),
        };
      };
      const pill = document.querySelector("header > div")?.getBoundingClientRect();
      const footer = inner(document.querySelector("footer > div"));
      const content =
        inner(document.querySelector("main > section.site-width")) ??
        inner(document.querySelector("main.site-width")) ??
        inner(document.querySelector("div.site-width"));
      return {
        pill: pill ? { left: pill.left, right: pill.right } : null,
        content,
        footer,
      };
    });

    const { pill, content, footer } = edges;
    expect(pill, path).not.toBeNull();
    expect(content, path).not.toBeNull();
    expect(footer, path).not.toBeNull();
    if (!pill || !content || !footer) continue;
    expect(Math.abs(pill.left - content.left), `${path} content left`).toBeLessThanOrEqual(1);
    expect(Math.abs(pill.right - content.right), `${path} content right`).toBeLessThanOrEqual(1);
    expect(Math.abs(pill.left - footer.left), `${path} footer left`).toBeLessThanOrEqual(1);
    expect(Math.abs(pill.right - footer.right), `${path} footer right`).toBeLessThanOrEqual(1);
  }
});

test("no layout shifts while opening a dialog, switching tabs and copying code", async ({
  page,
}) => {
  await page.addInitScript(() => {
    const win = window as unknown as { __shifts: number[] };
    win.__shifts = [];
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        const shift = entry as PerformanceEntry & { value: number };
        win.__shifts.push(shift.value);
      }
    }).observe({ type: "layout-shift", buffered: true });
  });

  await page.goto("/components/dialog");
  await expect(page.getByRole("heading", { level: 1, name: "Dialog" })).toBeVisible();
  await page.waitForTimeout(400);
  await page.evaluate(() => {
    (window as unknown as { __shifts: number[] }).__shifts = [];
  });

  // Open and close the dialog.
  await page.getByRole("button", { name: "Publish release" }).click();
  await expect(page.getByRole("dialog", { name: "Publish v2.0?" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toBeHidden();

  // Switch source tabs and copy code with prev/next nav visible.
  await page.evaluate(() => window.scrollTo(0, 450));
  await page.waitForTimeout(150);
  const componentPanel = page.getByRole("tabpanel", { name: "Component" });
  const usagePanel = page.getByRole("tabpanel", { name: "Usage" });
  await page.getByRole("tab", { name: "Component" }).click();
  await expect(componentPanel.locator("pre")).toContainText("@ui-sdk/react/dialog");
  await componentPanel.locator('button[aria-label^="Copy"]').click();
  await page.getByRole("tab", { name: "Usage" }).click();
  await expect(usagePanel.locator("pre")).toContainText("export function DialogDemo");
  await usagePanel.locator('button[aria-label^="Copy"]').click();
  await page.waitForTimeout(300);

  const total = await page.evaluate(() =>
    (window as unknown as { __shifts: number[] }).__shifts.reduce((sum, v) => sum + v, 0),
  );
  expect(total).toBeLessThan(0.01);
});

test("no horizontal scroll at phone width", async ({ page }) => {
  const errors = collectErrors(page);
  await page.setViewportSize({ width: 375, height: 812 });
  for (const path of ["/", "/components", "/components/menu", "/components/waterfall"]) {
    await page.goto(path);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow, path).toBeLessThanOrEqual(0);
  }
  expect(errors).toEqual([]);
});
