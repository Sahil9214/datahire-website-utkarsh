import React from "react";
import FAQ from "@/component/faq";
import Features from "@/component/features";
import HiringSides from "@/component/hiringSides";
import PricingPlans from "@/component/pricingPlans";
import KeyFeatures from "@/component/keyFeatures";
import LineBar from "@/component/lineBar";
import TechnicalRoles from "@/component/technicalRoles";
import HeroSection from "@/component/hero-section";

export default function Home() {
  return (
    <>
      <HeroSection/>
      <LineBar />
      <TechnicalRoles />
      <LineBar />
      <KeyFeatures />
      <LineBar />
      <HiringSides />
      <LineBar />
      <PricingPlans />
      <LineBar />
      <Features />
      <LineBar />
      <FAQ />
      <LineBar />
    </>
  );
}

