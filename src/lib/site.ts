export const SITE_URL = "https://finalseries.app";
/** Where FinalTools lives. The domain is shared by the whole FinalSeries. */
export const BASE = "/finaltools/";

export const REPO = "https://github.com/finalseries/FinalTools";
export const PLUGINS_REPO = "https://github.com/finalseries/FinalTools-plugins";
export const LATEST = `${REPO}/releases/latest`;

export const LOCALES = [
  { id: "en", path: BASE, label: "English" },
  { id: "zh-TW", path: `${BASE}zh-tw/`, label: "繁體中文" },
  { id: "zh-CN", path: `${BASE}zh-cn/`, label: "简体中文" },
] as const;

export type LocaleId = (typeof LOCALES)[number]["id"];

/** Where the chosen language is kept, so the first-visit redirect on the English page never overrides a choice. */
export const LOCALE_KEY = "finaltools-locale";
