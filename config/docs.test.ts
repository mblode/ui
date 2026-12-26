import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

import { expandMdx, toMarkdown } from "../lib/doc-source";
import { COMPONENT_CATEGORIES } from "./component-categories";
import { titleOf } from "./docs";

const docsDir = path.resolve(import.meta.dirname, "../content/docs");
const TITLE = /^title: (?<title>.+)$/mu;
const PREVIEW_NAME = /<ComponentPreview\s[^>]*?name="(?<name>[^"]+)"/gu;
// An address in place of a name, or a name that shadcn's own registry answers.
const WRONG_ADD = /shadcn@latest add (?!@blode\/)\S+/u;
const FENCE = /^(?<ticks>`{3,}).*?^\k<ticks>$/gmsu;
const JSX_TAG = /<\/?[A-Z]\w*/u;

const docs = readdirSync(docsDir, { recursive: true })
  .map(String)
  .filter((file) => file.endsWith(".mdx"))
  .map((file) => ({ content: readFileSync(path.join(docsDir, file), "utf-8"), file }));

const components = docs
  .filter(({ file }) => file.startsWith("components/") && file !== "components/index.mdx")
  .map(({ content, file }) => ({
    slug: path.basename(file, ".mdx"),
    title: TITLE.exec(content)?.groups?.title,
  }));

describe("navigation", () => {
  it("puts every component page in exactly one group", () => {
    const grouped = COMPONENT_CATEGORIES.flatMap((category) => category.slugs).toSorted();
    expect(grouped).toStrictEqual(components.map(({ slug }) => slug).toSorted());
  });

  it("names a component as its page does", () => {
    const wrong = components.filter(({ slug, title }) => titleOf(slug) !== title);
    expect(wrong).toStrictEqual([]);
  });
});

describe("docs", () => {
  it.each(docs)("$file installs from @blode", ({ content }) => {
    expect(content).not.toMatch(WRONG_ADD);
  });

  it.each(docs)("$file shows each demo once", ({ content }) => {
    const names = [...content.matchAll(PREVIEW_NAME)].map((match) => match.groups?.name);
    expect(names).toStrictEqual([...new Set(names)]);
  });

  // Both throw on a name that is not in the registry.
  it.each(docs)("$file has a source for every demo and install", ({ content }) => {
    expect(() => expandMdx(content)).not.toThrow();
    expect(
      toMarkdown(content)
        .replaceAll(FENCE, "")
        .replaceAll(/`[^`\n]+`/gu, ""),
    ).not.toMatch(JSX_TAG);
  });
});
