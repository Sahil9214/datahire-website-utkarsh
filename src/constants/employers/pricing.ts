import type { PricingPlan } from "@/constants/pricing/types";

export const JOB_POSTER_PRICING_PLANS: PricingPlan[] = [
  {
    name: "Sliver",
    price: "$49.99",
    priceSubtext: "Per user / month, billed yearly",
    saveBadge: true,
    buttonText: "Try DataHire.ai for $49.99",
    featuresHeading: "Everything in Pro, plus:",
    features: [
      { icon: "star", text: "500 AI screening credits/month" },
      { icon: "check", text: "Up to 5 active job postings" },
      {
        icon: "check",
        text: "AI match scoring for every applicant",
      },
      {
        icon: "check",
        text: "Automated resume screening and ranking",
      },
      {
        icon: "check",
        text: "Role-specific keyword and skills analysis",
      },
      {
        icon: "check",
        text: "Basic hiring pipeline management",
      },
    ],
  },
  {
    name: "Gold",
    price: "$99.99",
    priceSubtext: "Per user / month, billed yearly",
    saveBadge: true,
    buttonText: "Try DataHire.ai for $99.99",
    isPopular: true,
    featuresHeading: "Everything in Pro, plus:",
    features: [
      { icon: "star", text: "1200 AI screening credits/month" },
      { icon: "check", text: "Up to 15 active job postings" },
      {
        icon: "check",
        text: "Advanced AI candidate ranking and shortlisting",
      },
      {
        icon: "check",
        text: "Custom screening criteria per role",
      },
      {
        icon: "check",
        text: "Team collaboration and shared candidate notes",
      },
      {
        icon: "check",
        text: "Priority support and onboarding",
      },
    ],
  },
  {
    name: "Platinum",
    price: "Let's Talk",
    priceSubtext: "Custom Pricing",
    buttonText: "Talk to admin",
    featuresHeading: "Plan only for you:",
    features: [
      { icon: "star", text: "Custom AI screening credits" },
      { icon: "check", text: "Unlimited active job postings" },
      { icon: "check", text: "Custom AI ranking models per role" },
      {
        icon: "check",
        text: "ATS integrations and custom workflows",
      },
      {
        icon: "check",
        text: "Dedicated account manager and SLA support",
      },
    ],
  },
];
