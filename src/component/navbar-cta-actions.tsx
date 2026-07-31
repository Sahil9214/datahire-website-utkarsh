import Link from "next/link";
import {
  authHref,
  NAVBAR_AUTH_PATHS,
  type NavbarCtaVisibility,
} from "@/constants/common/navbar-cta";

interface NavbarCtaActionsProps {
  visibility: NavbarCtaVisibility;
  variant: "desktop" | "mobile";
  onNavigate?: () => void;
}

const loginClassName =
  "font-inter text-sm font-medium text-brand-charcoal hover:text-black transition-colors duration-200 px-3 py-2";

const signupClassName =
  "font-geist text-[15px] font-semibold text-brand-charcoal bg-brand-yellow rounded-lg px-5 py-3 h-11 flex items-center justify-center hover:bg-brand-yellow/90 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 shadow-sm hover:shadow";

const mobileLoginClassName =
  "w-full text-center font-inter text-base font-medium text-brand-charcoal border border-neutral-200 rounded-lg py-3 hover:bg-neutral-50 transition-colors";

const mobileSignupClassName =
  "w-full text-center font-geist text-base font-semibold text-brand-charcoal bg-brand-yellow rounded-lg py-3 hover:bg-brand-yellow/90 transition-all active:scale-[0.99] shadow";

const joinNowClassName =
  "font-plus-jakarta text-base font-semibold leading-6 text-brand-charcoal bg-brand-yellow rounded-lg px-5 py-3 h-12 min-w-[107px] flex items-center justify-center gap-2 whitespace-nowrap hover:bg-brand-yellow/90 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 shadow-sm hover:shadow shrink-0";

const mobileJoinNowClassName =
  "w-full text-center font-plus-jakarta text-base font-semibold leading-6 text-brand-charcoal bg-brand-yellow rounded-lg py-3 hover:bg-brand-yellow/90 transition-all active:scale-[0.99] shadow";

interface AuthGroupProps {
  label: string;
  loginHref: string;
  signupHref: string;
  variant: "desktop" | "mobile";
  showLabel: boolean;
  onNavigate?: () => void;
}

function AuthGroup({
  label,
  loginHref,
  signupHref,
  variant,
  showLabel,
  onNavigate,
}: AuthGroupProps) {
  const isDesktop = variant === "desktop";

  if (isDesktop) {
    return (
      <div className="flex items-center gap-4" aria-label={label}>
        {showLabel && (
          <span className="hidden 2xl:inline font-inter text-xs font-medium text-brand-charcoal/60 whitespace-nowrap">
            {label}
          </span>
        )}
        <Link href={loginHref} className={loginClassName}>
          Login
        </Link>
        <Link href={signupHref} className={signupClassName}>
          Sign Up
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3" aria-label={label}>
      {showLabel && (
        <p className="font-inter text-xs font-semibold uppercase tracking-wide text-brand-charcoal/60 px-1">
          {label}
        </p>
      )}
      <Link
        href={loginHref}
        onClick={onNavigate}
        className={mobileLoginClassName}
      >
        Login
      </Link>
      <Link
        href={signupHref}
        onClick={onNavigate}
        className={mobileSignupClassName}
      >
        Sign Up
      </Link>
    </div>
  );
}

export function NavbarCtaActions({
  visibility,
  variant,
  onNavigate,
}: NavbarCtaActionsProps) {
  const showBothAudiences = visibility.jobPoster && visibility.jobSeeker;
  const isDesktop = variant === "desktop";

  if (isDesktop) {
    return (
      <div className="flex items-center gap-4 lg:gap-6">
        {visibility.jobPoster && (
          <AuthGroup
            label="Job Poster"
            loginHref={authHref(NAVBAR_AUTH_PATHS.employer.login)}
            signupHref={authHref(NAVBAR_AUTH_PATHS.employer.register)}
            variant="desktop"
            showLabel={showBothAudiences}
          />
        )}
        {visibility.jobSeeker && (
          <AuthGroup
            label="Job Seeker"
            loginHref={authHref(NAVBAR_AUTH_PATHS.candidate.login)}
            signupHref={authHref(NAVBAR_AUTH_PATHS.candidate.register)}
            variant="desktop"
            showLabel={showBothAudiences}
          />
        )}
        {visibility.joinNow && (
          <Link href={authHref(NAVBAR_AUTH_PATHS.joinNow)} className={joinNowClassName}>
            Join Now
          </Link>
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {visibility.jobPoster && (
        <AuthGroup
          label="Job Poster"
          loginHref={authHref(NAVBAR_AUTH_PATHS.employer.login)}
          signupHref={authHref(NAVBAR_AUTH_PATHS.employer.register)}
          variant="mobile"
          showLabel={showBothAudiences}
          onNavigate={onNavigate}
        />
      )}
      {visibility.jobSeeker && (
        <AuthGroup
          label="Job Seeker"
          loginHref={authHref(NAVBAR_AUTH_PATHS.candidate.login)}
          signupHref={authHref(NAVBAR_AUTH_PATHS.candidate.register)}
          variant="mobile"
          showLabel={showBothAudiences}
          onNavigate={onNavigate}
        />
      )}
      {visibility.joinNow && (
        <Link
          href={authHref(NAVBAR_AUTH_PATHS.joinNow)}
          onClick={onNavigate}
          className={mobileJoinNowClassName}
        >
          Join Now
        </Link>
      )}
    </div>
  );
}
