import type { Metadata } from "next";
import HeroSection from "@/component/hero-section";
import LineBar from "@/component/lineBar";
import PricingPlans from "@/component/pricingPlans";
import FAQ from "@/component/faq";
import { PRICING_FAQ_ITEMS } from "@/constants/pricing/faq";

export const metadata: Metadata = {
  title: "Pricing Plans - Flexible AI Recruiting & Job Seeking | DataHire",
  description: "Find the plan that fits your growth. Flexible options for both job seekers looking for roles and employers scaling their technical recruiting.",
};

export default function PricingPage() {
  return (
    <>
      <HeroSection />
      <LineBar />
      <PricingPlans />
      <LineBar />
      <FAQ items={PRICING_FAQ_ITEMS} />
      <LineBar />
    </>
  );
}
