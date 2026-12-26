import { describe, expect, it } from "vitest";

import { badgeVariants } from "./badge";
import { buttonVariants } from "./button";

/*
 * The usual way to style a link is `className={buttonVariants({ variant })}`,
 * with nothing to merge the classes. Two that set the same property are then
 * settled by the stylesheet's order, which is how `outline` lost its border.
 */
const byVariant = [
  ...(["default", "destructive", "ghost", "link", "outline", "secondary", "success"] as const).map(
    (variant) => ({ classes: buttonVariants({ variant }), name: `button ${variant}` }),
  ),
  ...(["default", "destructive", "outline", "secondary"] as const).map((variant) => ({
    classes: badgeVariants({ variant }),
    name: `badge ${variant}`,
  })),
];

const borderColours = (classes: string) =>
  classes.split(" ").filter((name) => name.startsWith("border-"));

describe("variant classes used without a merge", () => {
  it.each(byVariant)("$name sets one border colour", ({ classes }) => {
    expect(borderColours(classes)).toHaveLength(1);
  });
});
