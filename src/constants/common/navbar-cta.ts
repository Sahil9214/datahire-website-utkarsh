export const APP_BASE_URL =
  process.env.NEXT_PUBLIC_APP_URL ?? "https://staging.datahire.ai";

export const CONTACT_PAGE_PATH = "/support";
export const PRICING_PAGE_PATH = "/pricing";
export const PRIVACY_POLICY_PATH = "/privacy-policy";
export const TERMS_PATH = "/terms-and-conditions";

export const NAVBAR_AUTH_PATHS = {
  employer: {
    login: "/employer/login",
    register: "/employer/register",
  },
  candidate: {
    login: "/candidate/login",
    register: "/candidate/register",
  },
  joinNow: "/",
} as const;

export type NavbarAudience = "employer" | "candidate";

export interface NavbarCtaVisibility {
  jobPoster: boolean;
  jobSeeker: boolean;
  joinNow: boolean;
}

export function authHref(path: string): string {
  return `${APP_BASE_URL}${path}`;
}
