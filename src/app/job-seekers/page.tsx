import type { Metadata } from "next";
import HeroSection from "@/component/hero-section";
import LineBar from "@/component/lineBar";
import Features from "@/component/features";
import PricingPlans from "@/component/pricingPlans";
import FAQ from "@/component/faq";
import { JOB_SEEKERS_FAQ_ITEMS } from "@/constants/job-seekers/faq";

export const metadata: Metadata = {
  title: "For Job Seekers - AI Resume Parsing & Automated Apply | DataHire",
  description: "Land your next engineering or technical role with less effort. Use AI to automate applications, find skill gaps, and match with top employers.",
};

export default function JobSeekersPage() {
  return (
    <>
      <HeroSection 
        badgeText="For Job Seekers"
        heading="Find tech jobs with AI that actually match your skills"
        paragraph="Upload your resume once. DataHire is the AI job matching software that analyses your profile, runs a job match score calculator on every role, identifies resume keyword gaps, and uses automated job application software to apply to your best matches — all on your behalf."
      />
      <LineBar />
      <Features />
      <LineBar />
      <PricingPlans audience="job-seeker" />
      <LineBar />
      <FAQ items={JOB_SEEKERS_FAQ_ITEMS} />
      <LineBar />
    </>
  );
}
