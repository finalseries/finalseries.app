import type { LocaleId } from "@/lib/site";

export type IconName =
  | "notepad" | "calculator" | "paint" | "code" | "folder" | "chat" | "terminal" | "file"
  | "lock" | "sleep" | "restart" | "camera" | "web" | "image";

export type LauncherItem = {
  group: "apps" | "files" | "actions";
  icon: IconName;
  /** `Name` or `名称|pin yin`, see `tokens`. */
  name: string;
  sub: string;
  alias?: string[];
};

export type Clip = {
  id: string;
  kind: "text" | "image" | "file";
  title: string;
  from: string;
  when: string;
  body: string;
};

export type Content = {
  locale: LocaleId;
  meta: { title: string; description: string };
  nav: { features: string; plugins: string; faq: string; language: string; menu: string };
  download: string;
  source: string;
  hero: {
    title: string[];
    lead: string;
    requirements: string;
    note: string;
    placeholder: string;
    inputLabel: string;
    demo: string;
    queries: string[];
    groups: Record<LauncherItem["group"] | "web", string>;
    items: LauncherItem[];
    searchWeb: string;
    openUrl: string;
    opened: string;
  };
  letters: {
    title: string[];
    lead: string;
    rows: { name: string; label: string }[];
  };
  clipboard: {
    title: string[];
    lead: string;
    points: string[];
    search: string;
    filters: { all: string; text: string; image: string; file: string };
    count: string;
    empty: string;
    keys: [string, string][];
    clips: Clip[];
  };
  shot: {
    title: string[];
    lead: string;
    steps: { title: string; body: string }[];
    window: { bar: string; card: string; address: string; token: string; copy: string; lines: string };
    pinned: string;
    alt: string;
  };
  plugins: {
    title: string[];
    lead: string;
    panel: {
      name: string;
      heading: string;
      drop: string;
      dropActive: string;
      hint: string;
      working: string;
      done: string;
      again: string;
    };
    files: string;
    filesValue: string;
    hosts: string;
    list: { name: string; body: string; hosts: string[] }[];
    store: string;
  };
  privacy: {
    title: string[];
    titleOff: string[];
    lead: string;
    you: string;
    updates: { name: string; when: string };
    storeLink: { name: string; when: string };
    note: string;
  };
  faq: { title: string; items: { q: string; a: string }[] };
  cta: { title: string[]; lead: string };
  footer: { license: string; issues: string; releases: string; pluginsRepo: string };
};
