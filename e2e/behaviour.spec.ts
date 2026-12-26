import { expect, test } from "@playwright/test";

/*
 * What axe cannot see: whether a control does its job. Each test covers a fault
 * that once shipped, driven through the demo a reader would try.
 */

const preview = '[data-slot="preview"]';

/** The HTML arrives before its handlers, so the first action may need repeating. */
const untilInteractive = (action: () => Promise<void>) =>
  expect(action).toPass({ intervals: [250], timeout: 10_000 });

test("multi combobox: a click opens the list and it stays open while picking", async ({ page }) => {
  await page.goto("/ui/docs/components/multi-combobox");
  const demo = page.locator(preview).first();
  const input = demo.getByRole("combobox");
  const chips = demo.getByRole("button", { name: /^Remove /u });

  await untilInteractive(async () => {
    await input.click();
    await expect(input).toHaveAttribute("aria-expanded", "true", { timeout: 500 });
  });
  // A second click is not a toggle.
  await input.click();
  await expect(input).toHaveAttribute("aria-expanded", "true");

  await page.keyboard.press("Enter");
  await expect(chips).toHaveCount(1);
  await page.keyboard.press("Enter");
  await expect(chips).toHaveCount(2);
  await expect(input).toHaveAttribute("aria-expanded", "true");
});

test("dialog: Escape closes it and returns focus to the trigger", async ({ page }) => {
  await page.goto("/ui/docs/components/dialog");
  const trigger = page.locator(preview).first().getByRole("button").first();

  await untilInteractive(async () => {
    await trigger.click({ timeout: 1000 });
    await expect(page.getByRole("dialog")).toBeVisible({ timeout: 500 });
  });
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toBeHidden();
  await expect(trigger).toBeFocused();
});

test("ask user questions: answering moves focus to the next question", async ({ page }) => {
  await page.goto("/ui/docs/components/ask-user-questions");
  const card = page.locator(preview).first();

  await untilInteractive(async () => {
    await card.getByRole("button", { name: /Designer/u }).click({ timeout: 1000 });
    await expect(card.getByText("Question 2 of 8")).toBeVisible({ timeout: 500 });
  });
  await expect(card.getByRole("heading", { name: "Which shape language" })).toBeFocused();
});

test("accordion: a disabled trigger cannot be opened", async ({ page }) => {
  await page.goto("/ui/docs/components/accordion");
  const trigger = page.locator(`${preview} [data-slot="accordion-trigger"][data-disabled]`).first();

  await expect(trigger).toHaveAttribute("aria-expanded", "false");
  await trigger.dispatchEvent("click");
  await expect(trigger).toHaveAttribute("aria-expanded", "false");
});

test("landing: the hero invoice keeps its button's width and name while it sends", async ({
  page,
}) => {
  await page.goto("/ui");
  const scene = page.locator('[data-slot="hero-scene"]');
  const send = scene.getByRole("button", { name: "Send invoice" });
  // The laid-out width: the press scales the button, which is not a change of size.
  const widthOf = () => send.evaluate((element) => (element as HTMLElement).offsetWidth);
  const width = await widthOf();
  await untilInteractive(async () => {
    await send.click({ timeout: 1000 });
    // Still found by its own name, with the spinner's after it.
    await expect(send).toHaveAttribute("aria-busy", "true", { timeout: 500 });
  });
  expect(await widthOf()).toBe(width);
  await expect(scene.getByRole("button", { name: "Take back invoice" })).toBeVisible();
});

test("landing: the hero button copies the agent prompt and announces it", async ({
  context,
  page,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/ui");
  await untilInteractive(async () => {
    await page.getByRole("button", { name: "Copy prompt" }).click({ timeout: 1000 });
    await expect(page.getByText("Prompt copied.")).toBeAttached({ timeout: 500 });
  });
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain(
    "npx shadcn@latest add @blode/ui --yes",
  );
});

test("landing: a failed copy leaves the prompt on the page to select", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", { value: undefined });
  });
  await page.goto("/ui");
  await untilInteractive(async () => {
    await page.getByRole("button", { name: "Copy prompt" }).click({ timeout: 1000 });
    await expect(page.getByText("Set up Blode UI in this project")).toBeVisible({ timeout: 500 });
  });
  // It stays once the button's icon has reset, or there is no time to select it.
  await expect(page.locator('[data-slot="marketing-hero"] [data-state="error"]')).toHaveCount(0);
  await expect(page.getByText("Set up Blode UI in this project")).toBeVisible();
});

test("docs: a page answers with Markdown at its .md address", async ({ request }) => {
  for (const path of ["/ui/docs.md", "/ui/docs/installation.md", "/ui/docs/components/button.md"]) {
    const response = await request.get(path);
    expect(response.status(), path).toBe(200);
    expect(response.headers()["content-type"], path).toContain("text/markdown");
  }
  const missing = await request.get("/ui/docs/not-a-page.md");
  expect(missing.status()).toBe(404);
});

test("theme visualiser: a theme lives in the URL and survives a reload", async ({ page }) => {
  await page.goto("/ui/theme-visualizer");
  const colour = page.getByRole("combobox", { name: "Colour" });

  await untilInteractive(async () => {
    await colour.click({ timeout: 1000 });
    await expect(page.getByRole("option", { name: "Emerald" })).toBeVisible({ timeout: 500 });
  });
  await page.getByRole("option", { name: "Emerald" }).click();
  await expect(page).toHaveURL(/\?color=emerald$/u);

  await page.reload();
  await expect(colour).toHaveText("Emerald");
});

test("theme visualiser: the contrast check measures every pair", async ({ page }) => {
  await page.goto("/ui/theme-visualizer?color=emerald");
  const dialog = page.getByRole("dialog", { name: "Contrast" });

  await untilInteractive(async () => {
    await page.getByRole("button", { name: "Check contrast" }).click({ timeout: 1000 });
    await expect(dialog).toBeVisible({ timeout: 500 });
  });
  await expect(dialog.getByRole("row", { name: /^Primary/u })).toContainText(/\d\.\d:1/u);
  await expect(dialog.getByRole("cell", { name: "—" })).toHaveCount(0);
});

test("docs: the contents list follows the page it is on", async ({ page }) => {
  await page.goto("/ui/docs/installation");
  const contents = page.getByRole("navigation", { name: "On this page" });
  await expect(contents.getByRole("link", { name: "Existing app" })).toBeVisible();

  await page.locator("#pagination").getByRole("link", { name: /Next/u }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Theming" })).toBeVisible();
  await expect(contents.getByRole("link", { name: "Radius" })).toBeVisible();
  await expect(contents.getByRole("link", { name: "Existing app" })).toHaveCount(0);
});

test("docs: search opens on a phone and finds a component", async ({ page }) => {
  await page.setViewportSize({ height: 844, width: 390 });
  await page.goto("/ui/docs");
  await page.getByRole("button", { name: /search/iu }).click();
  await page.getByRole("combobox").fill("toast");
  await page.getByRole("option", { name: "Sonner" }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Sonner" })).toBeVisible();
});

test("docs: an address that moved still leads to its page", async ({ page }) => {
  await page.goto("/ui/docs/installation/next");
  await expect(page).toHaveURL(/\/docs\/installation$/u);
});

test("sidebar: the demo opens on a phone and names the page it moved to", async ({ page }) => {
  await page.setViewportSize({ height: 844, width: 390 });
  await page.goto("/ui/docs/components/sidebar");
  const demo = page.locator(preview).first();
  const sheet = page.getByRole("dialog");

  // The preview crops what does not fit, and once cropped this button away.
  const trigger = demo.getByRole("button", { name: "Toggle Sidebar" });
  await untilInteractive(async () => {
    await trigger.click({ timeout: 500 });
    await expect(sheet).toBeVisible({ timeout: 500 });
  });
  await sheet.getByRole("button", { name: "Clients" }).click();
  await page.keyboard.press("Escape");
  await expect(demo.getByText("Clients")).toBeVisible();
});
