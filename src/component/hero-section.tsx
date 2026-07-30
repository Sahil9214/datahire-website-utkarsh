"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { easeOutExpo, transition } from "@/lib/motion";

interface HeroSectionProps {
  badgeText?: string;
  heading?: string;
  paragraph?: string;
}

const heroStagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.15 },
  },
};

const heroItem = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: easeOutExpo },
  },
};

const waveFloat = (duration: number, y: number) => ({
  y: [0, y, 0],
  transition: {
    duration,
    repeat: Infinity,
    ease: "easeInOut" as const,
  },
});

const HeroSection = ({
  badgeText = "Your AI Hiring Assistant",
  heading = "The AI Hiring Platform Built for Technical Talent",
  paragraph = "DataHire is an AI-powered ATS software that uses resume parsing, skill intelligence, and job match scoring to connect technical professionals with the right opportunities, faster than any traditional job board. Whether you're hiring or job hunting, our AI job matching software does the heavy lifting."
}: HeroSectionProps) => {
  return (
    <section className="relative w-full bg-white max-w-[1280px] mx-auto bg-brand-cream overflow-hidden border-x border-b border-[#E9E9E9] flex flex-col items-center pt-[56px] pb-0 px-4 sm:px-6 md:px-12 h-[600px] sm:h-[800px] lg:h-[944px]">
      
      <motion.div
        className="absolute inset-0 z-0 pointer-events-none select-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, ease: easeOutExpo }}
      >
        <Image
          src="/hero-section/hero-section-frame.svg"
          alt="Grid background lines"
          fill
          priority
          className="object-cover object-top opacity-100"
        />
      </motion.div>

      <motion.div
        className="absolute inset-x-0 bottom-0 top-[15%] z-0 sm:z-10 pointer-events-none select-none flex items-end justify-center overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.2, ease: easeOutExpo }}
      >
        <motion.div
          className="absolute bottom-0 w-[600px] sm:w-[1280px] h-[310px] sm:h-[621px] opacity-75 z-90 left-1/2 -translate-x-1/2 sm:left-auto sm:translate-x-0"
          animate={waveFloat(14, -12)}
        >
          <Image
            src="/hero-section/wave-2.svg"
            alt="Wave Layer 2"
            fill
            className="object-cover object-bottom"
          />
        </motion.div>
        <motion.div
          className="absolute bottom-0 w-[600px] sm:w-[1280px] h-[300px] sm:h-[600px] opacity-80 z-100 left-1/2 -translate-x-1/2 sm:left-auto sm:translate-x-0"
          animate={waveFloat(18, -8)}
        >
          <Image
            src="/hero-section/wave-1.svg"
            alt="Wave Layer 1"
            fill
            className="object-cover object-bottom"
          />
        </motion.div>
        <motion.div
          className="absolute bottom-0 w-[600px] sm:w-[1280px] h-[208px] sm:h-[417px] opacity-85 left-1/2 -translate-x-1/2 sm:left-auto sm:translate-x-0"
          animate={waveFloat(22, -16)}
        >
          <Image
            src="/hero-section/wave-3.svg"
            alt="Wave Layer 3"
            fill
            className="object-cover object-bottom"
          />
        </motion.div>
      </motion.div>

      <motion.div
        className="relative w-full max-w-[1096px] flex flex-col items-center gap-10 md:gap-14 lg:gap-[66px]"
        variants={heroStagger}
        initial="hidden"
        animate="visible"
      >
        
        <motion.div
          variants={heroItem}
          className="relative w-full max-w-[785px] bg-white border border-[#E5E5E5] rounded-none shadow-[0_8px_30px_rgba(37,27,24,0.01)] p-6 pb-20 sm:pb-14 flex flex-col items-center text-center gap-6 mt-6"
        >
          
          <motion.div
            className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center gap-2 px-3 py-1.5 border border-[#251B18]/10 rounded-[4px] bg-white shadow-none select-none max-w-[90%] sm:max-w-none justify-center z-20"
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ ...transition.springSoft, delay: 0.35 }}
          >
            <motion.span
              className="w-2.5 h-2.5 bg-[#F2B11C] rounded-sm flex-shrink-0"
              animate={{ scale: [1, 1.15, 1], opacity: [1, 0.85, 1] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            />
            <span className="font-geist font-medium text-[10px] lg:text-sm lg:leading-[20px] text-[#251B18] tracking-wide text-center sm:whitespace-nowrap">
              {badgeText}
            </span>
          </motion.div>

          <div className="relative z-20 flex flex-col items-center text-center gap-6 w-full">
            <motion.h1
              variants={heroItem}
              className="font-geist font-medium text-3xl sm:text-4xl md:text-[52px] lg:text-[64px] leading-tight md:leading-[68px] lg:leading-[76px] tracking-[-0.05em] lg:tracking-[-0.8px] text-[#251B18] max-w-[636px] mt-4"
            >
              {heading}
            </motion.h1>

            <motion.p
              variants={heroItem}
              className="font-geist font-normal text-sm sm:text-base lg:text-[18px] leading-relaxed lg:leading-[28px] text-[#33312F] max-w-[676px] px-1 sm:px-4"
            >
              {paragraph}
            </motion.p>
          </div>

          <motion.div
            variants={heroItem}
            className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 flex flex-row items-center gap-2 sm:gap-6 w-[calc(100%-2rem)] sm:w-auto z-20 justify-center"
          >
            <motion.a
              href="#signup"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={transition.fast}
              className="flex-1 sm:flex-none inline-flex items-center justify-center px-2 py-3 sm:px-6 sm:py-3.5 bg-[#F2B11C] hover:bg-[#E0A015] text-[#251B18] font-geist font-medium text-[11px] min-[375px]:text-[13px] sm:text-[16px] leading-[18px] sm:leading-[24px] rounded-[8px] shadow-sm whitespace-nowrap"
            >
              Start 14 Days Free Trial
            </motion.a>
            <motion.a
              href="#demo"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={transition.fast}
              className="flex-1 sm:flex-none inline-flex items-center justify-center px-2 py-3 sm:px-6 sm:py-3.5 bg-white hover:bg-neutral-50 text-[#251B18] border border-[#251B18]/10 font-geist font-medium text-[11px] min-[375px]:text-[13px] sm:text-[16px] leading-[18px] sm:leading-[24px] rounded-[8px] shadow-sm whitespace-nowrap"
            >
              Try a Demo
            </motion.a>
          </motion.div>

        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 48, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.55, ease: easeOutExpo }}
          whileHover={{ scale: 1.01 }}
          className="w-full max-w-[1008px] relative z-20 px-4 sm:px-6 md:px-0 mb-[-150px] md:mb-[-220px] lg:mb-[-300px]"
        >
          <Image
            src="/hero-section/hero-section.webp"
            alt="Candidate Dashboard Mockup"
            width={1008}
            height={716}
            className="w-full h-auto object-contain object-top select-none pointer-events-none rounded-[7px] border border-[#E5E5E5] shadow-[0_20px_50px_rgba(37,27,24,0.08)] bg-white"
            priority
          />
        </motion.div>

      </motion.div>

    </section>
  );
};

export default HeroSection;
