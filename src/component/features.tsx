"use client";

import React from "react";
import { motion } from "framer-motion";
import { FeatureCard, HOMEPAGE_FEATURES_CARDS } from "@/constants/home/features";
import { ScrollReveal, ScrollRevealStagger, StaggerItem } from "@/component/scroll-reveal";
import { transition } from "@/lib/motion";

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
  const gridClass = gridCols === 4
    ? "w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
    : "w-full grid grid-cols-1 md:grid-cols-3 gap-4";

  return (
    <section id="features" className="container bg-white py-12 md:py-20 lg:pt-[100px] lg:pb-[64px] px-4 md:px-[64px] flex flex-col items-center justify-center gap-10 md:gap-[56px] border border-border">
      <ScrollReveal className="w-full max-w-[725px] flex flex-col items-center justify-center gap-6">
        <div className="flex items-center gap-2.5 px-3 py-1.5 border border-brand-charcoal/10 rounded bg-white shadow-sm select-none">
          <span className="w-2.5 h-2.5 bg-brand-yellow rounded-[2px]" />
          <span className="font-geist font-medium text-sm text-brand-charcoal tracking-wide">
            {badgeText}
          </span>
        </div>
        
        <h2 className="font-geist font-medium text-3xl sm:text-4xl md:text-[50px] lg:text-[60px] lg:leading-[72px] text-brand-charcoal text-center tracking-[-0.05em] leading-tight max-w-[600px]">
          {titleText}
        </h2>
      </ScrollReveal>

      <ScrollRevealStagger className={gridClass} stagger={0.1}>
        {cards.map((card, index) => (
          <StaggerItem key={index}>
            <motion.div
              whileHover={{ y: -4, scale: 1.01 }}
              transition={transition.fast}
              className="flex flex-col justify-center items-center p-[30px_24px] gap-4 bg-brand-cream rounded-[13px] border border-transparent hover:border-brand-yellow/30 hover:shadow-[0_8px_30px_rgb(37,27,24,0.03)] h-full cursor-default"
            >
              <span className="font-geist font-semibold text-[32px] leading-[42px] text-center text-brand-gold">
                {card.metric}
              </span>
              {card.title && (
                <h3 className="font-geist font-bold text-[18px] leading-[23px] text-center text-black">
                  {card.title}
                </h3>
              )}
              <p className="font-geist font-normal text-sm leading-[18px] text-center text-brand-charcoal/85">
                {card.description}
              </p>
            </motion.div>
          </StaggerItem>
        ))}
      </ScrollRevealStagger>
    </section>
  );
}
