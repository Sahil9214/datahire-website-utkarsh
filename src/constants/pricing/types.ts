export type PricingFeatureIcon = "star" | "check";

export interface PricingFeature {
  text: string;
  icon: PricingFeatureIcon;
}

export interface PricingPlan {
  name: string;
  price: string;
  priceSubtext: string;
  saveBadge?: boolean;
  buttonText: string;
  isPopular?: boolean;
  featuresHeading: string;
  features: PricingFeature[];
}
