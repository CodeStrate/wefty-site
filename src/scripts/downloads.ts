import { REPO, url } from "../lib/site";
import { layoutThread } from "./thread";

// Download buttons that point straight at the latest release's files, with this visitor's OS first.

const RELEASES = `https://github.com/${REPO}/releases/latest`;
const BREW = "brew install --cask codestrate/tap/wefty";
const CHEVRON =
  '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M4.5 6.5 8 10l3.5-3.5"/></svg>';
const ICON =
  '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M8 2v8.5M4.2 7 8 10.8 11.8 7M3 13.5h10"/></svg>';

type Os = "mac" | "win" | "linux";

interface Target {
  os: Os;
  label: string;
  note: string;
  match: RegExp;
  /** A second package for the same OS, joined to the main button as a small segment. */
  alt?: { key: string; short: string; label: string; match: RegExp };
  /** Other ways to install, in a menu joined to the main button. */
  menu?: boolean;
}

const ua = navigator.userAgent;
const os: Os | null = /Mac/.test(ua)
  ? "mac"
  : /Win/.test(ua)
    ? "win"
    : /Linux|X11/.test(ua) && !/Android/.test(ua)
      ? "linux"
      : null;

const TARGETS: Target[] = [
  { os: "mac", label: "Download for macOS", note: "Apple Silicon", match: /\.dmg$/, menu: true },
  { os: "win", label: "Download for Windows", note: "", match: /Setup.*\.exe$/ },
  {
    os: "linux",
    label: "Download for Linux",
    note: "AppImage",
    match: /\.AppImage$/,
    alt: { key: "deb", short: ".deb", label: ".deb package for Debian and Ubuntu", match: /_amd64\.deb$/ },
  },
];

/** The macOS menu: the disk image, or Homebrew with its command and the install guide. */
function macMenu(dmg: string): string {
  return `<details class="dl-menu">
    <summary class="btn seg" aria-label="More ways to install on macOS">${CHEVRON}</summary>
    <div class="menu">
      <a class="item" href="${dmg}"><span>Install with .dmg</span><span class="ext">.dmg</span></a>
      <div class="item brew">
        <span>Install with Homebrew</span>
        <span class="cmd"><code>${BREW}</code><button type="button" data-copy="${BREW}" aria-label="Copy the Homebrew command">Copy</button></span>
        <a class="guide" href="${url("docs/install/#macos-with-homebrew")}">Install guide</a>
      </div>
    </div>
  </details>`;
}

function render(urls: Record<string, string>) {
  const ordered = [...TARGETS].sort((a, b) => Number(b.os === os) - Number(a.os === os));
  const html = ordered
    .map((target) => {
      const primary = target.os === (os ?? "mac") ? " primary" : "";
      const note = target.note ? ` <small>${target.note}</small>` : "";
      const button = `<a class="btn${primary}" href="${urls[target.os] ?? RELEASES}">${ICON}${target.label}${note}</a>`;
      if (target.menu) return `<span class="btn-group has-menu">${button}${macMenu(urls[target.os] ?? RELEASES)}</span>`;
      if (!target.alt) return button;
      const alt = `<a class="btn seg" href="${urls[target.alt.key] ?? RELEASES}" title="${target.alt.label}" aria-label="Download the ${target.alt.label}">${target.alt.short}</a>`;
      return `<span class="btn-group">${button}${alt}</span>`;
    })
    .join("");
  for (const slot of document.querySelectorAll("[data-downloads]")) slot.innerHTML = html;
  layoutThread();
}

// Copy buttons are redrawn with the menu, so listen once on the page.
document.addEventListener("click", async (event) => {
  const button = (event.target as Element).closest<HTMLButtonElement>("[data-copy]");
  if (!button) return;
  try {
    await navigator.clipboard.writeText(button.dataset.copy!);
    button.textContent = "Copied";
  } catch {
    button.textContent = "Select and copy";
  }
  setTimeout(() => (button.textContent = "Copy"), 1600);
});

// Close an open menu on a click outside it, or on Escape.
document.addEventListener("click", (event) => {
  for (const menu of document.querySelectorAll<HTMLDetailsElement>(".dl-menu[open]"))
    if (!menu.contains(event.target as Node)) menu.open = false;
});
document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  for (const menu of document.querySelectorAll<HTMLDetailsElement>(".dl-menu[open]")) {
    menu.open = false;
    menu.querySelector("summary")?.focus();
  }
});

render({});
fetch(`https://api.github.com/repos/${REPO}/releases/latest`, {
  headers: { Accept: "application/vnd.github+json" },
})
  .then((response) => (response.ok ? response.json() : Promise.reject(response.status)))
  .then((release: { tag_name: string; assets: { name: string; browser_download_url: string }[] }) => {
    const urls: Record<string, string> = {};
    for (const target of TARGETS) {
      const asset = release.assets.find((item) => target.match.test(item.name));
      if (asset) urls[target.os] = asset.browser_download_url;
      const altAsset = target.alt && release.assets.find((item) => target.alt!.match.test(item.name));
      if (altAsset && target.alt) urls[target.alt.key] = altAsset.browser_download_url;
    }
    render(urls);
    for (const slot of document.querySelectorAll("[data-version]")) slot.textContent = release.tag_name;
  })
  .catch(() => {
    // Offline or rate-limited: the buttons already point at the releases page.
  });
