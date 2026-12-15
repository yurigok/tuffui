export const siteConfig = {
  name: "TUFFUI",
  shortName: "tuffui",
  tagline: "free React components for AI chat and agent UIs",
  description:
    "Free, open-source React components for AI-agent interfaces: chats, tool calls, approvals, plans, traces, memory and usage.",
  // Local builds set NEXT_PUBLIC_SITE_URL so registry links point at the dev server.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://tuffui.com",
  github: "https://github.com/yurigok/tuffui",
  donate: "https://ko-fi.com/yurigokoryan",
  author: { name: "@yurigok", url: "https://x.com/yurigok" },
  license: "MIT",
} as const;

/** Namespace in the shadcn registry directory: `shadcn add @tuffui/<name>` works with no config. */
export const registryNamespace = `@${siteConfig.shortName}`;

export const registryItem = (name: string) => `${registryNamespace}/${name}`;

/** Full JSON URL: works with any shadcn CLI, including ones that predate the registry directory. */
export const registryUrl = (name: string) => `${siteConfig.url}/r/${name}.json`;
