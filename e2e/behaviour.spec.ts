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
