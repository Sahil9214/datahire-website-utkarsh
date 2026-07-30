"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FAQItem, HOME_FAQ_ITEMS } from "@/constants/home/faq";
import { ScrollReveal, ScrollRevealStagger, StaggerItem } from "@/component/scroll-reveal";
import { easeOutExpo, transition } from "@/lib/motion";

interface FAQProps {
  items?: FAQItem[];
}

export default function FAQ({ items = HOME_FAQ_ITEMS }: FAQProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section id="faq" className="w-full max-w-[1280px] mx-auto bg-white py-12 md:py-20 lg:pt-[100px] lg:pb-16 px-4 md:px-[64px] flex flex-col items-center justify-center gap-10 md:gap-[56px] border border-[#E5E5E5]">
      <div className="w-full max-w-[725px] flex flex-col items-center justify-center gap-10 md:gap-[54px]">
        
        <ScrollReveal className="w-full flex flex-col items-center gap-3.5">
          <div className="flex items-center gap-2.5 px-3 py-1.5 border border-brand-charcoal/10 rounded bg-white shadow-sm select-none">
            <span className="w-2.5 h-2.5 bg-brand-yellow rounded-sm" />
            <span className="font-geist font-medium text-sm text-brand-charcoal tracking-wide">
              FAQ
            </span>
          </div>
          
          <h2 className="font-geist font-medium text-3xl sm:text-4xl md:text-[44px] md:leading-[53px] text-brand-charcoal text-center tracking-[-0.06em] leading-tight max-w-[514px] mt-2">
            Frequently Asked Questions
          </h2>
        </ScrollReveal>

        <ScrollRevealStagger className="w-full flex flex-col gap-4" stagger={0.06}>
          {items.map((item, index) => {
            const isOpen = activeIndex === index;
            return (
              <StaggerItem key={index}>
              <motion.li
                layout
                className={`w-full border border-brand-charcoal/10 rounded-xl overflow-hidden ${
                  isOpen ? "bg-brand-cream" : "bg-white hover:border-brand-charcoal/20"
                }`}
                whileHover={!isOpen ? { scale: 1.005 } : undefined}
                transition={transition.fast}
              >
                <button
                  id={`faq-toggle-${index}`}
                  aria-expanded={isOpen}
                  aria-controls={`faq-content-${index}`}
                  onClick={() => toggleFAQ(index)}
                  className={`w-full text-left pt-6 px-6 sm:pt-[30px] sm:px-[40px] flex items-center justify-between gap-6 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-yellow/50 ${
                    isOpen ? "pb-[9.4px]" : "pb-6 sm:pb-[30px]"
                  }`}
                >
                  <span className="font-geist font-medium text-lg sm:text-xl leading-snug sm:leading-[30px] text-brand-charcoal">
                    {item.question}
                  </span>
                  
                  <motion.span
                    className="flex-shrink-0 w-6 h-[27px] flex items-center justify-center"
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.3, ease: easeOutExpo }}
                  >
                    <svg
                      className="w-3.5 h-3.5 text-brand-charcoal"
                      viewBox="0 0 14 14"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden="true"
                    >
                      <path
                        d="M7 1v12"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                      <path
                        d="M1 7h12"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                    </svg>
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-content-${index}`}
                      role="region"
                      aria-labelledby={`faq-toggle-${index}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: easeOutExpo }}
                      className="overflow-hidden"
                    >
                      <motion.div className="px-6 pb-6 sm:px-[40px] sm:pb-[30px] text-sm sm:text-base leading-relaxed text-brand-charcoal/80 font-normal">
                        {item.answer}
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.li>
              </StaggerItem>
            );
          })}
        </ScrollRevealStagger>
      </div>
    </section>
  );
}
