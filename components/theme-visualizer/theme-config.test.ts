import { describe, expect, it } from "vitest";

import { contrastBetween } from "./contrast";
import { buildPreviewStyle, DEFAULT_THEME_STATE } from "./theme-config";
import type { ThemeState } from "./theme-config";

/** The colour inside `var(--name, colour)`. */
const literal = (value: string) =>
  /^var\([^,]+, (?<colour>.+)\)$/u.exec(value)?.groups?.colour ?? "";

// Teal is the one that failed: its dark fill is light, though its shade number
// says otherwise.
const THEMES: Pick<ThemeState, "colorFamily" | "shade">[] = [
  { colorFamily: "indigo", shade: "600" },
  { colorFamily: "rose", shade: "600" },
  { colorFamily: "teal", shade: "700" },
  { colorFamily: "yellow", shade: "500" },
];

describe("buildPreviewStyle", () => {
  it.each(THEMES)("keeps $colorFamily button text at 4.5:1 in light and dark", (theme) => {
    for (const darkMode of [false, true]) {
      const vars = buildPreviewStyle({ ...DEFAULT_THEME_STATE, ...theme, darkMode }) as Record<
        string,
        string
      >;
      expect(
        contrastBetween(literal(vars["--primary-foreground"]), literal(vars["--primary"])),
      ).toBeGreaterThanOrEqual(4.5);
    }
  });
});
