import { describe, expect, it } from "vitest";

import { contrastBetween } from "@/components/theme-visualizer/contrast";
import {
  buildPreviewStyle,
  DEFAULT_THEME_STATE,
  THEME_COLOR_SCALES,
} from "@/components/theme-visualizer/theme-config";

import { WALL_THEMES } from "./wall-themes";

describe("WALL_THEMES", () => {
  it("uses the scale colour each theme applies as its swatch", () => {
    for (const item of WALL_THEMES) {
      const family = item.theme?.colorFamily ?? "neutral";
      const shade = item.theme?.shade ?? "900";
      expect(item.swatch).toBe(THEME_COLOR_SCALES[family][shade]);
    }
  });

  it("keeps button text at 4.5:1 or better in light and dark", () => {
    const literal = (value: unknown) =>
      /^var\([^,]+, (?<colour>.+)\)$/u.exec(String(value))?.[1] ?? "";

    for (const { theme, value } of WALL_THEMES) {
      if (theme) {
        for (const darkMode of [false, true]) {
          const style = buildPreviewStyle({ ...DEFAULT_THEME_STATE, ...theme, darkMode });
          const vars = style as Record<string, string>;
          const ratio = contrastBetween(
            literal(vars["--primary-foreground"]),
            literal(vars["--primary"]),
          );
          expect(ratio, `${value}, ${darkMode ? "dark" : "light"}`).toBeGreaterThanOrEqual(4.5);
        }
      }
    }
  });
});
