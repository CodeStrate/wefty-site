/** One published release of the app, for the changelog. */
export interface Release {
  tag: string;
  name: string;
  /** ISO date the release was published. */
  publishedAt: string;
  prerelease: boolean;
  /** The release notes as GitHub renders them (sanitized HTML). */
  html: string;
  url: string;
}

const RELEASES_URL = "https://api.github.com/repos/CodeStrate/Wefty/releases?per_page=100";

/**
 * The app's published releases, newest first, fetched at build time. The release notes are the
 * changelog's single source of truth. A failed fetch fails the build, so the site never ships an
 * empty changelog.
 */
export async function getReleases(): Promise<Release[]> {
  const headers: Record<string, string> = {
    // Asks GitHub for body_html: the notes already rendered from Markdown.
    Accept: "application/vnd.github.html+json",
    "X-GitHub-Api-Version": "2022-11-28",
  };
  // In Actions, the workflow's token avoids the 60-requests-an-hour anonymous limit.
  const token = process.env.GITHUB_TOKEN;
  if (token) headers.Authorization = `Bearer ${token}`;

  const response = await fetch(RELEASES_URL, { headers });
  if (!response.ok) {
    throw new Error(`Couldn't fetch releases: ${response.status} ${response.statusText}`);
  }
  const releases: {
    tag_name: string;
    name: string | null;
    published_at: string | null;
    draft: boolean;
    prerelease: boolean;
    body_html?: string;
    html_url: string;
  }[] = await response.json();

  return releases
    .filter((release) => !release.draft && release.published_at)
    .map((release) => ({
      tag: release.tag_name,
      name: release.name || release.tag_name,
      publishedAt: release.published_at!,
      prerelease: release.prerelease,
      html: release.body_html ?? "",
      url: release.html_url,
    }));
}
