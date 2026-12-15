import { catalog, getCategory, type CatalogEntry } from "@/lib/catalog";
import { componentDocs } from "@/lib/docs";
import { registryItem, registryNamespace, registryUrl, siteConfig } from "@/lib/site";

export const installCommand = (slug: string) =>
  `npx shadcn@latest add ${registryItem(slug)}`;

export function header() {
  return [
    `# ${siteConfig.name}`,
    "",
    `> ${siteConfig.description}`,
    "",
    "Components are React 19 + Tailwind CSS v4 + motion, distributed as a shadcn registry. Installing copies the source into components/ui and adds theme tokens (surface, surface-raised, border-strong, brand, positive, negative, warning) on top of the standard shadcn tokens.",
    "",
    `${registryNamespace} is in the shadcn registry directory, so \`npx shadcn@latest add ${registryItem("<name>")}\` needs no setup. If an older or pinned shadcn CLI can't resolve it, use the full URL, which works with any version: \`npx shadcn@latest add ${registryUrl("<name>")}\`.`,
    "",
  ];
}

export function componentSection(entry: CatalogEntry) {
  const docs = componentDocs[entry.slug];
  const lines = [
    `## ${entry.name}`,
    "",
    entry.description,
    "",
    `- Category: ${getCategory(entry.category).name}`,
    `- Docs: ${siteConfig.url}/components/${entry.slug}`,
    `- Install: \`${installCommand(entry.slug)}\``,
    "",
  ];
  if (!docs?.props.length) return lines;
  lines.push(
    "### Props",
    "",
    "| Prop | Type | Default | Description |",
    "| --- | --- | --- | --- |",
  );
  for (const prop of docs.props) {
    const type = prop.type.replaceAll("|", "\\|");
    lines.push(
      `| ${prop.name}${prop.required ? " (required)" : ""} | \`${type}\` | ${prop.default ? `\`${prop.default}\`` : "—"} | ${prop.description} |`,
    );
  }
  lines.push("", "### Usage", "", "```tsx", docs.usage, "```", "");
  if (docs.types) lines.push("### Types", "", "```ts", docs.types, "```", "");
  return lines;
}

export function llmsFull() {
  return [...header(), ...catalog.flatMap(componentSection)].join("\n");
}
