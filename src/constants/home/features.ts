export interface FeatureCard {
  metric: string;
  title?: string;
  description: string;
}

export const HOMEPAGE_FEATURES_CARDS: FeatureCard[] = [
  {
    metric: "3×",
    title: "Faster shortlisting",
    description: "AI-ranked candidates reach hiring managers faster, cutting screening time by up to 70%",
  },
  {
    metric: "94%",
    title: "Match accuracy",
    description: "Domain-specific scoring models trained on technical role requirements outperform keyword search",
  },
  {
    metric: "0",
    title: "Manual profile creation",
    description: "Upload your resume once. AI builds your profile, extracts skills, and starts matching immediately",
  },
  {
    metric: "5",
    title: "Technical domains covered",
    description: "Data Engineering, AI/ML, Cloud, Analytics, and Solution Architecture",
  },
  {
    metric: "Daily",
    title: "Auto apply credits",
    description: "Pro users get 3 AI-assisted applications every day, applied with approval at every step",
  },
  {
    metric: "Live",
    title: "Application tracking",
    description: "Every application tracked in one pipeline with real-time status updates",
  },
];
