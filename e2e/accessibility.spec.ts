import { readdirSync } from "node:fs";
import path from "node:path";
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

/*
 * Runs axe over the live demos on every component page. It looks only inside the
 * previews, so a failure is a fault in a component or its demo, not in the page
 * around it. Light runs at desktop width and dark at phone width, which covers
 * both themes and both layouts without visiting each page four times.
 */

const docs = path.join(import.meta.dirname, "..", "content", "docs", "components");
const components = readdirSync(docs)
  .filter((file) => file.endsWith(".mdx") && file !== "index.mdx")
  .map((file) => file.replace(".mdx", ""));

const looks = [
  { colorScheme: "light", viewport: { height: 900, width: 1280 } },
  { colorScheme: "dark", viewport: { height: 800, width: 320 } },
] as const;

test.describe.configure({ mode: "parallel" });

for (const { colorScheme, viewport } of looks) {
  test.describe(`accessibility, ${colorScheme}`, () => {
    test.use({ colorScheme, contextOptions: { reducedMotion: "reduce" }, viewport });

    for (const component of components) {
      test(component, async ({ page }) => {
        const errors: string[] = [];
        page.on("pageerror", (error) => errors.push(error.message));

        await page.addInitScript((theme) => localStorage.setItem("theme", theme), colorScheme);
        await page.goto(`/ui/docs/components/${component}`);
        await expect(page.locator("html")).toHaveClass(new RegExp(colorScheme, "u"));

        // Demos load on their own. Wait for every one, or axe reads an empty box
        // and passes it.
        await expect(page.locator('[data-slot="preview"]')).not.toHaveCount(0);
        await expect(page.locator('[data-slot="preview"]:not([data-ready])')).toHaveCount(0, {
          timeout: 20_000,
        });

        // Some name their controls just after they mount, so poll briefly.
        await expect(async () => {
          const { violations } = await new AxeBuilder({ page })
            .include('[data-slot="preview"]')
            // Demos are fragments of a page, not pages.
            .disableRules(["region", "heading-order", "landmark-unique"])
            .analyze();

          expect(
            violations.flatMap(({ id, nodes }) => nodes.map(({ target }) => `${id}: ${target}`)),
          ).toEqual([]);
        }).toPass({ intervals: [250, 500, 1000], timeout: 10_000 });

        expect(errors).toEqual([]);
      });
    }
  });
}
