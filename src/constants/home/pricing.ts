export interface PricingPlan {
  name: string;
  subtitle: string;
  monthlyPrice: number;
  annualPrice: number;
  features: string[];
  buttonText: string;
  isPopular: boolean;
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    name: "Basic Plan",
    subtitle: "Perfect for individuals & small teams",
    monthlyPrice: 49,
    annualPrice: 39,
    features: [
      "Smart task creation",
      "Basic AI prioritization",
      "List & Kanban views",
      "Personal workspace",
    ],
    buttonText: "Try DataHire.ai for Free",
    isPopular: false,
  },
  {
    name: "Pro Plan",
    subtitle: "Unlock advanced workflows",
    monthlyPrice: 89,
    annualPrice: 69,
    features: [
      "Advanced AI task automation",
      "Team collaboration tools",
      "Real-time notifications",
      "Priority support",
    ],
    buttonText: "Try DataHire.ai for $",
    isPopular: true,
  },
  {
    name: "Enterprise Plan",
    subtitle: "Custom AI & enterprise-grade support",
    monthlyPrice: 129,
    annualPrice: 99,
    features: [
      "Full AI workflow automation",
      "Role-based access control",
      "Custom integrations",
      "Dedicated support",
    ],
    buttonText: "Try DataHire.ai for $",
    isPopular: false,
  },
];
