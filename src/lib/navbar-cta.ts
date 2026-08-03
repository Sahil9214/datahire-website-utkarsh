import {
  CONTACT_PAGE_PATH,
  PRICING_PAGE_PATH,
  PRIVACY_POLICY_PATH,
  TERMS_PATH,
  type NavbarCtaVisibility,
} from "@/constants/common/navbar-cta";

const EMPLOYER_AUTH_PREFIX = "/employer/";
const CANDIDATE_AUTH_PREFIX = "/candidate/";
const EMPLOYER_MARKETING_PREFIX = "/employers";
const CANDIDATE_MARKETING_PREFIX = "/job-seekers";

function isEmployerAuthPath(pathname: string): boolean {
  return pathname === "/employer" || pathname.startsWith(EMPLOYER_AUTH_PREFIX);
}

function isCandidateAuthPath(pathname: string): boolean {
  return pathname === "/candidate" || pathname.startsWith(CANDIDATE_AUTH_PREFIX);
}

export function getNavbarCtaVisibility(pathname: string): NavbarCtaVisibility {
  const isHome = pathname === "/";
  const isContact = pathname === CONTACT_PAGE_PATH;
  const isEmployerAuth = isEmployerAuthPath(pathname);
  const isCandidateAuth = isCandidateAuthPath(pathname);

  if (
    isHome ||
    isContact ||
    pathname === PRICING_PAGE_PATH ||
    pathname === PRIVACY_POLICY_PATH ||
    pathname === TERMS_PATH
  ) {
    return { jobPoster: false, jobSeeker: false, joinNow: true };
  }

  if (isEmployerAuth) {
    return { jobPoster: false, jobSeeker: true, joinNow: false };
  }

  if (isCandidateAuth) {
    return { jobPoster: true, jobSeeker: false, joinNow: false };
  }

  if (pathname.startsWith(EMPLOYER_MARKETING_PREFIX)) {
    return { jobPoster: true, jobSeeker: false, joinNow: false };
  }

  if (pathname.startsWith(CANDIDATE_MARKETING_PREFIX)) {
    return { jobPoster: false, jobSeeker: true, joinNow: false };
  }

  return { jobPoster: true, jobSeeker: true, joinNow: false };
}
