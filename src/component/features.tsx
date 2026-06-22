import React from "react";
import { FeatureCard, HOMEPAGE_FEATURES_CARDS } from "@/constants/home/features";

export type FeatureCardProps = FeatureCard;

interface FeaturesProps {
  badgeText?: string;
  titleText?: string;
  cards?: FeatureCard[];
  gridCols?: number;
}

export default function Features({
  badgeText = "Why DataHire.ai",
  titleText = "Not just another job board",
  cards = HOMEPAGE_FEATURES_CARDS,
  gridCols = 3,
}: FeaturesProps) {
  // Determine grid classes based on gridCols
  const gridClass = gridCols === 4
    ? "w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
    : "w-full grid grid-cols-1 md:grid-cols-3 gap-4";

  return (
    <section id="features" className="w-full max-w-[1280px] mx-auto bg-white py-12 md:py-20 lg:pt-[100px] lg:pb-[64px] px-4 md:px-[64px] flex flex-col items-center justify-center gap-10 md:gap-[56px] border border-[#E5E5E5]">
      {/* Header Block */}
      <div className="w-full max-w-[725px] flex flex-col items-center justify-center gap-6">
        {/* Badge */}
        <div className="flex items-center gap-2.5 px-3 py-1.5 border border-[#251B18]/10 rounded bg-white shadow-sm select-none">
          <span className="w-2.5 h-2.5 bg-brand-yellow rounded-[2px]" />
          <span className="font-geist font-medium text-sm text-[#251B18] tracking-wide">
            {badgeText}
          </span>
        </div>
        
        {/* Title */}
        <h2 className="font-geist font-medium text-3xl sm:text-4xl md:text-[50px] lg:text-[60px] lg:leading-[72px] text-[#251B18] text-center tracking-[-0.05em] leading-tight max-w-[600px]">
          {titleText}
        </h2>
      </div>

      {/* Grid of Cards */}
      <div className={gridClass}>
        {cards.map((card, index) => (
          <div
            key={index}
            className="flex flex-col justify-center items-center p-[30px_24px] gap-4 bg-[#FAF7F5] rounded-[13px] border border-transparent transition-all duration-300 hover:border-brand-yellow/30 hover:shadow-[0_8px_30px_rgb(37,27,24,0.03)] hover:scale-[1.01] h-full"
          >
            {/* Metric */}
            <span className="font-geist font-semibold text-[32px] leading-[42px] text-center text-[#936909]">
              {card.metric}
            </span>
            {/* Title */}
            {card.title && (
              <h3 className="font-geist font-bold text-[18px] leading-[23px] text-center text-[#000000]">
                {card.title}
              </h3>
            )}
            {/* Description */}
            <p className="font-geist font-normal text-sm leading-[18px] text-center text-[#251B18]/85">
              {card.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
