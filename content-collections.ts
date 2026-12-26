import { mkdir, writeFile } from "node:fs/promises";
import { defineCollection, defineConfig } from "@content-collections/core";
import { compileMDX } from "@content-collections/mdx";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypePrettyCode from "rehype-pretty-code";
import type { Options } from "rehype-pretty-code";
import rehypeSlug from "rehype-slug";
import { codeImport } from "remark-code-import";
import remarkGfm from "remark-gfm";
import { createHighlighter } from "shiki";
import { visit } from "unist-util-visit";
import { z } from "zod";

import { componentCount } from "./config/component-count";
import { siteUrl } from "./config/site";
import { rehypeComponent } from "./lib/rehype-component";
import { rehypeNpmCommand } from "./lib/rehype-npm-command";

const EVENT_META_REGEX = /event="(?<event>[^"]*)"/u;
const INDEX_PATH_SUFFIX_REGEX = /(?:^|\/)index$/u;
const WINDOWS_PATH_SEPARATOR_REGEX = /\\/gu;
const COMPONENT_COUNT_REGEX = /\{componentCount\}/gu;

/*
 * `proxy.ts` has to know whether a doc path is real before Next routes the
 * request, because `docs/[[...slug]]` answers an unmatched param with the
 * route's prerendered App Shell and a 200 that is already sent by the time the
 * slug is read. It cannot import this collection to find out: the generated
 * module carries every doc's compiled MDX (11 MB), so each build drops the
 * slugs on their own here.
 */
const GENERATED_DIR = "lib/generated";

// The hook is attached after `defineCollection` returns, not passed to it.
// `onSuccess` is typed against the collection's own transformed document, so
// inside the call it is an inference site for that type: annotate the parameter
// and every `Doc` and `Page` in the repo collapses to this shape, leave it
// inferred and the type is circular. Assigning afterwards is neither.
interface Routable {
  published?: boolean;
  slug: string;
}

async function writeKnownPaths(file: string, documents: Routable[]) {
  const paths = documents
    .filter((document) => document.published !== false)
    .map((document) => document.slug)
    .toSorted();
  await mkdir(GENERATED_DIR, { recursive: true });
  await writeFile(`${GENERATED_DIR}/${file}`, `${JSON.stringify(paths, null, 2)}\n`);
}

const prettyCodeOptions: Options = {
  getHighlighter: (options) =>
    createHighlighter({
      ...options,
    }),
  grid: false,
  keepBackground: false,
  onVisitHighlightedChars(node) {
    if (!node.properties.className) {
      node.properties.className = [];
    }
    node.properties.className = ["word--highlighted"];
  },
  onVisitHighlightedLine(node) {
    if (!node.properties.className) {
      node.properties.className = [];
    }
    node.properties.className.push("line--highlighted");
  },
  onVisitLine(node) {
    // Prevent lines from collapsing in `display: grid` mode, and allow empty
    // lines to be copy/pasted
    if (node.children.length === 0) {
      node.children = [{ type: "text", value: " " }];
    }

    if (!node.properties.className) {
      node.properties.className = [];
    }

    node.properties.className.push("line");
  },
  theme: {
    dark: "github-dark-default",
    light: "github-light-default",
  },
};

const pages = defineCollection({
  directory: "content/pages",
  include: "**/*.mdx",
  name: "Page",
  schema: z.object({
    content: z.string(),
    description: z.string(),
    title: z.string(),
  }),
  transform: async (document, context) => {
    const body = await compileMDX(context, document, {
      remarkPlugins: [codeImport, remarkGfm],
    });
    return {
      ...document,
      body: {
        code: body,
        raw: document.content,
      },
      slug: `/${document._meta.path}`,
      slugAsParams: document._meta.path,
    };
  },
});

const documents = defineCollection({
  directory: "content/docs",
  include: "**/*.mdx",
  name: "Doc",
  schema: z.object({
    component: z.boolean().optional().default(false),
    content: z.string(),
    date: z.string().optional(),
    description: z.string(),
    featured: z.boolean().optional().default(false),
    image: z.string().optional(),
    links: z
      .object({
        api: z.string().optional(),
        doc: z.string().optional(),
      })
      .optional(),
    published: z.boolean().default(true),
    // Overrides `title` in the `<title>` tag only. `title` is also the rendered
    // h1, so a doc that needs a keyword-bearing search title without an awkward
    // heading sets both. Mirrors the `seoTitle` frontmatter on blode.co posts.
    seoTitle: z.string().optional(),
    // Off when the page opens with its own introduction. The description still
    // feeds search results, `llms.txt` and the Markdown mirror.
    subtitle: z.boolean().optional().default(true),
    title: z.string(),
    toc: z.boolean().optional().default(true),
  }),
  transform: async (source, context) => {
    // Docs write `{componentCount}` instead of a number, so the prose, the
    // meta description and the Markdown mirror all follow the registry.
    const document = {
      ...source,
      content: source.content.replaceAll(COMPONENT_COUNT_REGEX, String(componentCount)),
      description: source.description.replaceAll(COMPONENT_COUNT_REGEX, String(componentCount)),
    };
    const slugAsParams = document._meta.path
      .replaceAll(WINDOWS_PATH_SEPARATOR_REGEX, "/")
      .replace(INDEX_PATH_SUFFIX_REGEX, "");
    const body = await compileMDX(context, document, {
      rehypePlugins: [
        rehypeSlug,
        rehypeComponent,
        () => (tree) => {
          visit(tree, (node) => {
            if (node?.type === "element" && node?.tagName === "pre") {
              const [codeEl] = node.children;
              if (codeEl.tagName !== "code") {
                return;
              }
              if (codeEl.data?.meta) {
                // Extract event from meta and pass it down the tree.
                const match = codeEl.data?.meta.match(EVENT_META_REGEX);
                if (match) {
                  node.__event__ = match ? match[1] : null;
                  codeEl.data.meta = codeEl.data.meta.replace(EVENT_META_REGEX, "");
                }
              }
              node.__rawString__ = codeEl.children?.[0].value;
              node.__src__ = node.properties?.__src__;
              node.__style__ = node.properties?.__style__;
            }
          });
        },
        [rehypePrettyCode, prettyCodeOptions],
        () => (tree) => {
          visit(tree, (node) => {
            if (node?.type === "element" && node?.tagName === "figure") {
              if (!("data-rehype-pretty-code-figure" in node.properties)) {
                return;
              }

              const preElement = node.children.at(-1);
              if (preElement.tagName !== "pre") {
                return;
              }

              preElement.properties.__withMeta__ = node.children.at(0).tagName === "div";
              preElement.properties.__rawString__ = node.__rawString__;

              if (node.__src__) {
                preElement.properties.__src__ = node.__src__;
              }

              if (node.__event__) {
                preElement.properties.__event__ = node.__event__;
              }

              if (node.__style__) {
                preElement.properties.__style__ = node.__style__;
              }

              const codeElement = preElement.children?.[0];
              if (codeElement?.type === "element" && codeElement?.tagName === "code") {
                codeElement.properties["data-line-numbers"] = "";
                codeElement.properties["data-theme"] = undefined;
                codeElement.properties.style = undefined;

                for (const lineElement of codeElement.children ?? []) {
                  if (
                    lineElement?.type === "element" &&
                    lineElement?.tagName === "span" &&
                    lineElement?.properties &&
                    "data-line" in lineElement.properties
                  ) {
                    if (!lineElement.properties.className) {
                      lineElement.properties.className = [];
                    }

                    if (Array.isArray(lineElement.properties.className)) {
                      if (!lineElement.properties.className.includes("line")) {
                        lineElement.properties.className.push("line");
                      }
                    } else {
                      lineElement.properties.className = [lineElement.properties.className, "line"];
                    }
                  }
                }
              }
            }
          });
        },
        rehypeNpmCommand,
        [
          rehypeAutolinkHeadings,
          {
            properties: {
              ariaLabel: "Link to section",
              className: ["subheading-anchor"],
            },
          },
        ],
      ],
      remarkPlugins: [codeImport, remarkGfm],
    });
    return {
      ...document,
      body: {
        code: body,
        raw: document.content,
      },
      image: `${siteUrl}/og?title=${encodeURI(
        document.title,
      )}&description=${encodeURI(document.description)}`,
      slug: slugAsParams ? `/docs/${slugAsParams}` : "/docs",
      slugAsParams,
    };
  },
});

documents.onSuccess = (items: Routable[]) => writeKnownPaths("doc-paths.json", items);

export default defineConfig({
  content: [documents, pages],
});
