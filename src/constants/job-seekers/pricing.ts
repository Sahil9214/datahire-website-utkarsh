import type { PricingPlan } from "@/constants/pricing/types";

export const JOB_SEEKER_PRICING_PLANS: PricingPlan[] = [
  {
    name: "Sliver",
    price: "$19.99",
    priceSubtext: "Per user / month, billed yearly",
    saveBadge: true,
    buttonText: "Try DataHire.ai for $19.99",
    featuresHeading: "Everything in Pro, plus:",
    features: [
      { icon: "star", text: "800 AI credits/month" },
      {
        icon: "check",
        text: "Smart Auto Applications — 3/day with AI job matching",
      },
      { icon: "check", text: "15 cycles of AI-driven resume enhancements" },
      {
        icon: "check",
        text: "Resume Personalization — JD-based resume tailoring with AI score optimization",
      },
      {
        icon: "check",
        text: "AI-powered keyword alignment for job visibility",
      },
      {
        icon: "check",
        text: "Personalized cover letters for each job application",
      },
    ],
  },
  {
    name: "Gold",
    price: "$34.99",
    priceSubtext: "Per user / month, billed yearly",
    saveBadge: true,
    buttonText: "Try DataHire.ai for $34.99",
    isPopular: true,
    featuresHeading: "Everything in Pro, plus:",
    features: [
      { icon: "star", text: "1200 AI credits/month" },
      {
        icon: "check",
        text: "Smart Auto Applications — 5/day with AI job matching",
      },
      { icon: "check", text: "22 cycles of AI-driven resume enhancements" },
      {
        icon: "check",
        text: "Resume Personalization — JD-based resume tailoring with AI score optimization",
      },
      {
        icon: "check",
        text: "AI-powered keyword alignment for job visibility",
      },
      {
        icon: "check",
        text: "Personalized cover letters for each job application",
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
      { icon: "star", text: "Custom AI credits" },
      { icon: "check", text: "Custom Smart Auto Applications" },
      { icon: "check", text: "Custom resume enhancements" },
      {
        icon: "check",
        text: "Customization — for each job description, featuring advanced AI score optimization.",
      },
      {
        icon: "check",
        text: "Custom cover letters crafted for every job application",
      },
    ],
  },
];
