/** The site's base path with a trailing slash ("/wefty-site/"), for links to pages and public files. */
export const base = import.meta.env.BASE_URL.replace(/\/?$/, "/");

/** A path inside the site, e.g. `url("docs/install/")`. */
export const url = (path: string) => `${base}${path}`;

export const REPO = "CodeStrate/Wefty";
export const REPO_URL = `https://github.com/${REPO}`;

/** The agents Wefty reads, in the order the site lists them, with the app's own colours. */
export const AGENTS = [
  { key: "claude", name: "Claude Code", color: "#e5732e", continuable: true },
  { key: "codex", name: "Codex", color: "#3b8eea", continuable: true },
  { key: "cursor", name: "Cursor", color: "#9a6fd6", continuable: false },
  { key: "opencode", name: "Opencode", color: "#d9a520", continuable: true },
  { key: "antigravity", name: "Antigravity", color: "#d05bb4", continuable: true },
] as const;

export type AgentKey = (typeof AGENTS)[number]["key"];
