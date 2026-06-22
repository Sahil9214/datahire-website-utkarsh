export interface Language {
  code: string;
  label: string;
  href: string;
  flag: string;
}

export const LANGUAGES: Language[] = [
  { code: "en", label: "English", href: "/", flag: "🇺🇸" },
  { code: "es", label: "Español", href: "/es", flag: "🇪🇸" },
  { code: "de", label: "Deutsch", href: "/de", flag: "🇩🇪" },
  { code: "fr", label: "Français", href: "/fr", flag: "🇫🇷" },
];

export const NAV_LINKS = [
  { label: "For Job Seekers", href: "/job-seekers" },
  { label: "For Employers", href: "/employers" },
  { label: "Pricing", href: "/pricing" },
  { label: "Support", href: "/support" },
];
