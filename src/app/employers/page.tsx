import type { Metadata } from "next";
import HeroSection from "@/component/hero-section";
import LineBar from "@/component/lineBar";
import Features from "@/component/features";
import { EMPLOYER_PROBLEMS } from "@/constants/employers/problems";
import FAQ from "@/component/faq";
import PricingPlans from "@/component/pricingPlans";

export const metadata: Metadata = {
  title: "For Employers - Intelligent Candidate Screening & Matching | DataHire",
  description: "Hire top technical talent in minutes. Screen resumes with AI, calculate match scores, and streamline your recruitment pipeline with DataHire.",
};

export default function EmployersPage() {
  return (
    <>
      <HeroSection 
        badgeText="For employers"
        heading="Stop screening hundreds of resumes. Rank the best first with AI."
        paragraph="DataHire is an AI candidate ranking software that automatically evaluates, scores, and ranks every applicant using role-specific AI applicant tracking system intelligence — so your team focuses on hiring, not filtering. This is resume screening automation built for teams that want to hire software engineers faster."
      />
      
      <LineBar />

      <Features
        badgeText="The hiring problem"
        titleText="Traditional hiring creates noise."
        cards={EMPLOYER_PROBLEMS}
        gridCols={4}
      />
      <PricingPlans audience="job-poster" />

      <FAQ/>
      
      <LineBar />
    </>
  );
}
