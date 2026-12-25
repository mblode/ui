import { describe, expect, it } from "vitest";

import { COMPONENT_CATEGORIES } from "./component-categories";
import { docsConfig } from "./docs";

const documented = docsConfig.sidebarNav
  .flatMap((group) => group.items ?? [])
  .flatMap((item) =>
    item.href?.startsWith("/docs/components/") ? [item.href.split("/").pop()] : [],
  )
  .toSorted();

describe("component categories", () => {
  it("puts every documented component in exactly one group", () => {
    const grouped = COMPONENT_CATEGORIES.flatMap((category) => category.slugs).toSorted();
    expect(grouped).toStrictEqual(documented);
  });
});
