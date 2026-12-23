export type Release = { version: string; installer: string; size: string };

/** Used when GitHub cannot be reached during the build. An older installer updates itself, so it stays a valid link. */
const FALLBACK: Release = {
  version: "0.6.0",
  installer:
    "https://github.com/finalseries/FinalTools/releases/download/v0.6.0/FinalTools-0.6.0-Setup.exe",
  size: "9.3 MB",
};

type ApiRelease = {
  tag_name: string;
  assets: { name: string; size: number; browser_download_url: string }[];
};

let pending: Promise<Release> | undefined;

async function load(): Promise<Release> {
  try {
    const token = process.env.GITHUB_TOKEN;
    const res = await fetch(
      "https://api.github.com/repos/finalseries/FinalTools/releases/latest",
      {
        cache: "force-cache",
        signal: AbortSignal.timeout(8000),
        headers: token ? { Authorization: `Bearer ${token}` } : undefined,
      },
    );
    if (!res.ok) throw new Error(`GitHub answered ${res.status}`);
    const release = (await res.json()) as ApiRelease;
    const setup = release.assets.find((a) => a.name.endsWith("-Setup.exe"));
    if (!setup) throw new Error("the latest release has no installer");
    return {
      version: release.tag_name.replace(/^v/, ""),
      installer: setup.browser_download_url,
      size: `${(setup.size / 1e6).toFixed(1)} MB`,
    };
  } catch (error) {
    console.warn(`Using the built-in release data: ${String(error)}`);
    return FALLBACK;
  }
}

/** The latest release, read once per build. */
export function getRelease() {
  return (pending ??= load());
}
