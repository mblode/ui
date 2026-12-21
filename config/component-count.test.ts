import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

import { registry } from "@/registry";
import { componentCount } from "./component-count";

const read = (file: string) => readFileSync(path.join(import.meta.dirname, "..", file), "utf-8");

describe("componentCount", () => {
  it("counts every registry:ui item in the published registry", () => {
    const published = registry.items.filter((item) => item.type === "registry:ui");

    expect(componentCount).toBe(published.length);
  });

  // The README is plain Markdown on GitHub, so it is the one place the number
  // has to be typed by hand.
  it("matches the number in the README", () => {
    expect(read("README.md")).toContain(`**${componentCount} React components`);
  });
});
