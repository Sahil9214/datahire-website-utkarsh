"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PRICING_PLANS } from "@/constants/home/pricing";
import { ScrollReveal, ScrollRevealStagger, StaggerItem } from "@/component/scroll-reveal";
import { easeOutExpo, transition } from "@/lib/motion";

export default function PricingPlans() {
  const [isAnnual, setIsAnnual] = useState(true);

  return (
    <motion.div className="bg-[#FAF7F5]">
    <section
      id="pricing"
      className="w-full max-w-[1280px] mx-auto py-12 md:py-20 lg:pt-[100px] lg:pb-[100px] px-4 md:px-[64px] flex flex-col items-center justify-center gap-10 md:gap-[56px] border border-[#E5E5E5]"
    >
      <ScrollReveal className="w-full flex flex-col items-center gap-6 text-center">
        <motion.div className="flex items-center gap-2.5 px-3 py-1.5 border border-[#251B18]/10 rounded bg-white shadow-sm select-none">
          <span className="w-2.5 h-2.5 bg-brand-yellow rounded-sm" />
          <span className="font-geist font-medium text-sm text-[#251B18] tracking-wide">
            Pricing Plans
          </span>
        </motion.div>

        <h2 className="font-geist font-medium text-3xl sm:text-4xl md:text-[50px] lg:text-[60px] lg:leading-[72px] text-[#251B18] tracking-[-0.05em] leading-tight max-w-[800px]">
          Start free. Scale as you grow.
        </h2>

        <motion.div
          className="relative mt-4 flex items-center justify-center gap-4"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15, ...transition.smooth }}
        >
          <motion.span
            animate={{ opacity: !isAnnual ? 1 : 0.65 }}
            className={`font-geist text-sm sm:text-base ${!isAnnual ? "font-medium" : ""} text-[#251B18]`}
          >
            Monthly
          </motion.span>

          <button
            onClick={() => setIsAnnual(!isAnnual)}
            className="w-12 h-6 sm:w-14 sm:h-7 bg-neutral-200 rounded-full p-1 relative focus:outline-none focus:ring-2 focus:ring-brand-yellow/50"
            aria-label="Toggle between monthly and annual pricing"
          >
            <motion.div
              className="w-4 h-4 sm:w-5 sm:h-5 bg-brand-yellow rounded-full"
              layout
              transition={transition.spring}
              animate={{ x: isAnnual ? 24 : 0 }}
            />
          </button>

          <motion.span
            animate={{ opacity: isAnnual ? 1 : 0.65 }}
            className={`font-geist text-sm sm:text-base ${isAnnual ? "font-medium" : ""} text-[#251B18]`}
          >
            Annual
          </motion.span>

          <motion.div
            className="absolute left-[calc(100%-8px)] top-[-36px] w-[140px] hidden sm:flex flex-col items-start select-none pointer-events-none"
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          >
            <span
              className="text-brand-yellow text-sm font-semibold tracking-wide italic whitespace-nowrap rotate-[4deg]"
              style={{ fontFamily: "'Caveat', 'Kalam', 'Comic Sans MS', cursive" }}
            >
              Save up to 20%
            </span>
            <svg
              className="w-12 h-8 text-brand-yellow mt-0.5 ml-[-12px] rotate-[10deg]"
              viewBox="0 0 46 28"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M5 23C15 15 28 8 40 18M40 18C36 17 31 16 29 18M40 18C39 13 36 8 33 6"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </motion.div>
        </motion.div>
      </ScrollReveal>

      <ScrollRevealStagger className="w-full grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch" stagger={0.1}>
        {PRICING_PLANS.map((plan, index) => {
          const currentPrice = isAnnual ? plan.annualPrice : plan.monthlyPrice;
          
          let btnText = plan.buttonText;
          if (plan.buttonText.endsWith("$")) {
            btnText = `${plan.buttonText}${currentPrice}`;
          }

          return (
            <StaggerItem key={index}>
              <motion.div
                whileHover={{ y: -6, scale: plan.isPopular ? 1.02 : 1.01 }}
                transition={transition.fast}
                className={`flex flex-col justify-between p-6 sm:p-8 rounded-[20px] bg-white border min-h-[450px] relative h-full ${
                  plan.isPopular
                    ? "border-brand-yellow shadow-[0_12px_36px_rgba(242,177,28,0.1)] scale-[1.02]"
                    : "border-neutral-200 hover:border-neutral-300 hover:shadow-[0_8px_30px_rgba(0,0,0,0.02)]"
                }`}
              >
              <div className="flex flex-col gap-2">
                <h3 className="font-geist font-semibold text-xl text-[#251B18]">
                  {plan.name}
                </h3>
                <p className="font-geist text-sm text-[#251B18]/70 leading-relaxed">
                  {plan.subtitle}
                </p>
              </div>

              <div className="my-6 flex items-baseline gap-1 select-none">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={`${plan.name}-${currentPrice}`}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -16 }}
                    transition={{ duration: 0.35, ease: easeOutExpo }}
                    className="font-geist font-medium text-4xl sm:text-[44px] text-[#251B18]"
                  >
                    ${currentPrice}
                  </motion.span>
                </AnimatePresence>
                <span className="font-geist text-sm text-[#251B18]/60">
                  /month
                </span>
              </div>

              <hr className="border-[#E5E5E5] mb-6" />

              <ul className="flex flex-col gap-4 mb-8 flex-grow">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-3">
                    <svg
                      className="w-4 h-4 text-brand-yellow flex-shrink-0"
                      viewBox="0 0 16 16"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M13.3333 4L5.99996 11.3333L2.66663 8"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span className="font-geist text-sm sm:text-[15px] text-[#251B18]/85 leading-relaxed">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full py-3.5 px-4 font-geist font-medium text-base rounded-lg ${
                  plan.isPopular
                    ? "bg-brand-yellow text-brand-charcoal hover:bg-brand-yellow/90 hover:shadow-[0_4px_20px_rgba(242,177,28,0.25)]"
                    : "bg-white text-brand-charcoal border border-[#E5E5E5] hover:bg-neutral-50 hover:border-neutral-300"
                }`}
              >
                {btnText}
              </motion.button>
            </motion.div>
            </StaggerItem>
          );
        })}
      </ScrollRevealStagger>
    </section>
    </motion.div>
  );
}
