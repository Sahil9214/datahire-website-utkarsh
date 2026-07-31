"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  JOB_POSTER_PRICING_PLANS,
  JOB_SEEKER_PRICING_PLANS,
  type PricingFeature,
  type PricingPlan,
} from "@/constants/home/pricing";
import { ScrollReveal } from "@/component/scroll-reveal";
import { transition } from "@/lib/motion";

type PricingAudience = "job-seeker" | "job-poster";

export type PricingPlansProps = {
  audience?: PricingAudience;
};

function FeatureIcon({ icon }: { icon: PricingFeature["icon"] }) {
  if (icon === "star") {
    return (
      <svg
        className="w-3.5 h-3.5 shrink-0 text-brand-charcoal"
        viewBox="0 0 14 14"
        fill="none"
        aria-hidden
      >
        <path
          d="M7 1.5L8.35 5.15L12.25 5.35L9.25 7.75L10.2 11.6L7 9.55L3.8 11.6L4.75 7.75L1.75 5.35L5.65 5.15L7 1.5Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg
      className="w-3.5 h-3.5 shrink-0 text-neutral-500"
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden
    >
      <path
        d="M2.5 7.25L5.75 10.5L11.5 4.75"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SaveBadge() {
  return (
    <span className="inline-flex items-center justify-center rounded-md bg-[linear-gradient(90deg,#C6A444_0%,#EFD483_45%,#F7E5A5_55%,#C6A244_100%)] px-2.5 py-1.5 text-[10px] font-semibold leading-3 text-brand-charcoal">
      SAVE 20%
    </span>
  );
}

function PricingCard({ plan }: { plan: PricingPlan }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={transition.fast}
      className="flex h-full flex-col gap-8 rounded-3xl bg-white p-8 shadow-[0_12px_24px_rgba(0,0,0,0.03)] border border-neutral-100"
    >
      <div className="flex flex-col gap-3">
        <h3 className="font-plus-jakarta text-xl font-bold leading-6 text-[#09090B]">
          {plan.name}
        </h3>

        <div className="flex flex-col gap-1 pt-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-plus-jakarta text-[32px] font-bold leading-[38px] tracking-[-0.2px] text-[#09090B]">
              {plan.price}
            </span>
            {plan.saveBadge && <SaveBadge />}
          </div>
          <p className="font-plus-jakarta text-sm leading-5 text-[#737373]">
            {plan.priceSubtext}
          </p>
        </div>
      </div>

      <motion.button
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
        className={`w-full rounded-lg px-5 py-3 font-plus-jakarta text-base font-medium leading-6 ${
          plan.isPopular
            ? "bg-brand-yellow text-brand-charcoal hover:bg-brand-yellow/90"
            : "border border-brand-charcoal/10 bg-white text-brand-charcoal hover:bg-neutral-50"
        }`}
      >
        {plan.buttonText}
      </motion.button>

      <div className="flex flex-col gap-4">
        <p className="font-plus-jakarta text-sm font-bold leading-5 tracking-[-0.16px] text-[#09090B]">
          {plan.featuresHeading}
        </p>

        <ul className="flex flex-col gap-3">
          {plan.features.map((feature, index) => (
            <li key={index} className="flex items-start gap-2">
              <span className="mt-0.5">
                <FeatureIcon icon={feature.icon} />
              </span>
              <span className="font-plus-jakarta text-sm leading-5 tracking-[-0.16px] text-[#737373]">
                {feature.text}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}

function AudienceToggle({
  audience,
  onChange,
}: {
  audience: PricingAudience;
  onChange: (audience: PricingAudience) => void;
}) {
  const options: { value: PricingAudience; label: string }[] = [
    { value: "job-seeker", label: "Job Seeker" },
    { value: "job-poster", label: "Job Poster" },
  ];

  return (
    <div className="relative flex w-full items-end justify-center gap-2.5 pl-0 sm:pl-[150px]">
      <div className="flex items-center gap-0.5 rounded-[10px] border border-neutral-100 bg-white p-1 shadow-[0_12px_24px_rgba(0,0,0,0.03)]">
        {options.map((option) => {
          const isActive = audience === option.value;

          return (
            <button
              key={option.value}
              type="button"
              onClick={() => onChange(option.value)}
              className={`rounded-lg px-3 py-2.5 font-geist text-sm font-medium leading-5 transition-colors ${
                isActive
                  ? "bg-brand-yellow text-[#09090B]"
                  : "text-[#09090B] hover:bg-neutral-50"
              }`}
              aria-pressed={isActive}
            >
              {option.label}
            </button>
          );
        })}
      </div>

      <div className="relative hidden h-[66px] w-40 shrink-0 sm:block">
        <span
          className="absolute left-[34px] top-[-1px] rotate-[5deg] font-plus-jakarta text-lg leading-7 text-brand-yellow"
          style={{ fontFamily: "'Caveat', 'Kalam', cursive" }}
        >
          Save up to 20%
        </span>
        <svg
          className="absolute left-0 top-[30px] h-9 w-14 text-brand-yellow"
          viewBox="0 0 55 36"
          fill="none"
          aria-hidden
        >
          <path
            d="M4 8C18 4 34 10 48 24"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M48 24L42 22M48 24L46 18"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}

export default function PricingPlans({ audience: fixedAudience }: PricingPlansProps) {
  const [audience, setAudience] = useState<PricingAudience>("job-seeker");
  const activeAudience = fixedAudience ?? audience;
  const showToggle = !fixedAudience;
  const plans =
    activeAudience === "job-seeker"
      ? JOB_SEEKER_PRICING_PLANS
      : JOB_POSTER_PRICING_PLANS;

  return (
    <motion.div className="bg-brand-cream">
      <section
        id="pricing"
        className="container flex flex-col items-center justify-center gap-10 border border-border px-4 py-12 md:gap-14 md:px-16 md:py-20 lg:pt-[100px] lg:pb-16"
      >
        <ScrollReveal className="flex w-full flex-col items-center gap-6 text-center">
          <div className="flex items-center gap-2.5 rounded border border-brand-charcoal/10 bg-white px-3 py-1.5 shadow-sm select-none">
            <span className="h-2.5 w-2.5 rounded-sm bg-brand-yellow" />
            <span className="font-plus-jakarta text-sm font-medium leading-5 text-brand-charcoal">
              Pricing Plans
            </span>
          </div>

          <h2 className="max-w-[1096px] font-plus-jakarta text-3xl font-medium leading-tight tracking-[-0.8px] text-brand-charcoal sm:text-4xl md:text-5xl lg:text-[64px] lg:leading-[76px]">
            Start free. Scale as you grow.
          </h2>

          {showToggle && (
            <div className="w-full pt-2">
              <AudienceToggle audience={audience} onChange={setAudience} />
            </div>
          )}
        </ScrollReveal>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeAudience}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={transition.fast}
            className="grid w-full grid-cols-1 items-stretch gap-5 md:grid-cols-3 lg:gap-6"
          >
            {plans.map((plan) => (
              <PricingCard key={plan.name} plan={plan} />
            ))}
          </motion.div>
        </AnimatePresence>
      </section>
    </motion.div>
  );
}
