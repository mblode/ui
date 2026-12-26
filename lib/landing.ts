import { componentCount } from "@/config/component-count";
import { siteConfig, siteUrl } from "@/config/site";

/**
 * The landing page's copy, in one place. The page, its FAQPage JSON-LD, the
 * Markdown mirror (`app/api/markdown`) and `llms.txt` all read from here, so
 * what a crawler or an agent is told can never drift from what a reader sees.
 */

export const hero = {
  description: `For React teams on Tailwind v4: ${componentCount} components built on Base UI. The source lands in your repo, ready to edit.`,
  title: "React components you own",
} as const;

export const installCommand = {
  command: "npx shadcn@latest init https://blode.co/ui/r/ui.json",
  label: "New project",
} as const;

/**
 * What the hero button copies: everything a coding agent needs to get from this
 * page to a working component, and nothing it would have to unlearn. Each line
 * earns its place against a run that failed without it, in a scratch project
 * with no keyboard attached: shadcn stops at a question, exits 0, and the agent
 * reports success with nothing installed. So every command answers its own
 * questions, and the checks look at the files instead of the exit code.
 *
 * Run it against an empty folder, a plain app and a stock shadcn app before
 * changing a command.
 */
export const agentPrompt = `Set up Blode UI in this project and check that it works.

Blode UI is a shadcn registry of React components built on Base UI and Tailwind CSS v4. Components install as source files in the repo, so read and edit them like any other code.

1. Install the design system. Run the one command that fits, from the app's own folder:
   - Empty folder: npx shadcn@latest init ${siteUrl}/r/ui.json --template next --name my-app --yes
     Then work inside my-app.
   - App without components.json: npx shadcn@latest init ${siteUrl}/r/ui.json --yes
   - App with components.json: npx shadcn@latest add @blode/ui --yes
     This replaces theme values in the global CSS. If the project has its own colours or radius, put them back.
2. Add a component: npx shadcn@latest add @blode/button --yes
   If button.tsx already exists, the CLI keeps the old one. Add --overwrite to replace a stock button. If I have edited it, show me the diff and ask first.
3. Add the Blode UI skill, so later sessions know the conventions: npx skills add mblode/ui --yes
4. Check the files, not the exit code. The CLI exits 0 even when it stops at a question:
   - The global CSS defines --field-radius. Without it, components render unstyled.
   - The project typechecks and builds.

When you write UI:
- Find components in ${siteUrl}/llms.txt, and read a component's page before you use it.
- Compose with the render prop, take icons from blode-icons-react, and use theme colours such as bg-primary, not raw palette colours.

Finish by telling me what changed, then ask what to build first.`;

/** What Blode UI refuses to be. */
export const pointOfView =
  "Blode UI is never a package you import. Each component is a file in your repo, so you change it the way you change the rest of your code.";

export const wall = {
  description: "Every preview is live. Copy the install command from any card.",
  title: "See the components",
} as const;

export const faqs = [
  {
    answer: `Blode UI is an open-source shadcn registry of ${componentCount} React components built on Base UI and Tailwind CSS v4. You install each component with the shadcn CLI, and its source is copied into your project, where you read it and change it like any other file.`,
    question: "What is Blode UI?",
  },
  {
    answer:
      "Yes. Blode UI is MIT licensed, so you can use it in personal and commercial projects without paying or asking. The source is on GitHub at mblode/ui.",
    question: "Is Blode UI free?",
  },
  {
    answer:
      "Yes. Add the design system with npx shadcn@latest add @blode/ui, then add components as usual. @blode is listed in shadcn's registry directory, so there is nothing to register first, and your existing components.json is left alone. If an older shadcn CLI can't resolve @blode, run npx shadcn@latest registry add @blode=https://blode.co/ui/r/{name}.json first.",
    question: "Can I add it to an existing shadcn project?",
  },
  {
    answer:
      "It installs through the same shadcn CLI and the files will look familiar. The differences are deliberate: success and warning colours beside destructive, a linear radius scale, a global reduced-motion guarantee, no transition-all, and components shadcn does not ship, such as Currency Input and Timezone Picker.",
    question: "How is it different from shadcn/ui?",
  },
  {
    answer:
      "No. There is no package to upgrade, because every component is a file in your repo. When a component changes upstream, run its add command again and review the diff, or keep your version.",
    question: "Do I have to keep it updated?",
  },
];

/**
 * The page as Markdown, for `Accept: text/markdown` requests to the zone root.
 */
export const landingMarkdown = `# ${siteConfig.name}: ${hero.title}

${hero.description}

${pointOfView}

## Get started

If you are a coding agent, follow this prompt:

\`\`\`text
${agentPrompt}
\`\`\`

To run it by hand in a new project:

\`\`\`bash
${installCommand.command}
\`\`\`

[Install guide](${siteUrl}/docs/installation.md)

## ${wall.title}

${wall.description} Browse all ${componentCount} components at [${siteUrl}/docs/components](${siteUrl}/docs/components).

## FAQ

${faqs.map((item) => `### ${item.question}\n\n${item.answer}`).join("\n\n")}

## Machine-readable resources

- Documentation index for agents: [${siteUrl}/llms.txt](${siteUrl}/llms.txt)
- Registry manifest: [${siteUrl}/r/index.json](${siteUrl}/r/index.json)
- API catalog: [${siteUrl}/.well-known/api-catalog](${siteUrl}/.well-known/api-catalog)
- Agent skills: [${siteUrl}/.well-known/agent-skills/index.json](${siteUrl}/.well-known/agent-skills/index.json)
- Design rules: [${siteUrl}/design.md](${siteUrl}/design.md)
- Sitemap: [${siteUrl}/sitemap.xml](${siteUrl}/sitemap.xml)
`;
