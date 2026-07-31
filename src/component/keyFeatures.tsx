"use client";

import Image from "next/image";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TABS, AUTOPLAY_DURATION, INTERVAL_SPEED } from "@/constants/home/key-features";
import { easeOutExpo, viewportOnce } from "@/lib/motion";

export default function KeyFeatures() {
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const [progress, setProgress] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  // Autoplay and progress bar interval logic
  useEffect(() => {
    if (isPaused) return;

    setProgress(0);
    const startTime = Date.now();

    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const pct = Math.min((elapsed / AUTOPLAY_DURATION) * 100, 100);
      setProgress(pct);

      if (elapsed >= AUTOPLAY_DURATION) {
        setActiveIdx((prevIdx) => (prevIdx + 1) % TABS.length);
      }
    }, INTERVAL_SPEED);

    return () => clearInterval(interval);
  }, [isPaused, activeIdx]);

  const handleTabClick = (idx: number) => {
    setIsPaused(true); // Pause autoplay on manual interaction
    setActiveIdx(idx);
    setProgress(100); // Keep full color on manual click selection
  };

  return (
    <motion.section
      id="key-features"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={viewportOnce}
      transition={{ duration: 0.8, ease: easeOutExpo }}
      className="container overflow-hidden bg-cover bg-center border border-border relative shadow-2xl transition-all duration-300"
      style={{ backgroundImage: 'url("/ai-behind.webp")' }}
    >
      {/* Glassmorphic overlay */}
      <div className="absolute inset-0 bg-white/[0.03] backdrop-blur-[50px] z-0" />

      {/* Main Container */}
      <div className="relative z-10 p-6 md:p-14 flex flex-col gap-10 md:gap-14 isolation-isolate">
        {/* Top Header */}
        <div className="w-full flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6">
          {/* Left Block */}
          <div className="flex flex-col items-start gap-4 max-w-[500px]">
            {/* Badge */}
            <div className="flex items-center gap-2 px-3 py-1.5 border border-white/12 rounded bg-white/5 backdrop-blur-sm select-none">
              <span className="w-2.5 h-2.5 bg-brand-yellow rounded-sm" />
              <span className="font-geist font-medium text-sm text-brand-cream tracking-wide">
                The AI behind every match
              </span>
            </div>
            {/* Heading */}
            <h2 className="font-geist font-medium text-3xl sm:text-4xl md:text-[44px] md:leading-[53px] tracking-[-0.05em] text-brand-cream">
              Datahire's key features for your ideal role.
            </h2>
          </div>

          {/* Right Block */}
          <div className="max-w-[340px]">
            <p className="font-geist font-normal text-sm sm:text-base leading-relaxed text-brand-cream/70 tracking-tight">
              No manual profile creation. No guesswork. The AI handles matching, gap analysis, and applications — you focus on interviews.
            </p>
          </div>
        </div>

        {/* Navigation Tabs (Text Line Wrap) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full  pt-6">
          {TABS.map((tab, idx) => {
            const isActive = activeIdx === idx;
            return (
              <button
                key={tab.id}
                onClick={() => handleTabClick(idx)}
                className="flex flex-col items-start text-left gap-3 group cursor-pointer w-full focus:outline-none"
              >
                {/* Progress bar line */}
                <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden relative">
                  <div
                    className="absolute left-0 top-0 bottom-0 bg-brand-yellow rounded-full transition-all ease-linear"
                    style={{
                      width: isActive ? `${progress}%` : "0%",
                      transitionDuration: isActive && !isPaused ? `${INTERVAL_SPEED}ms` : "150ms",
                    }}
                  />
                </div>
                {/* Title */}
                <span
                  className={`font-geist font-medium text-sm md:text-[18px] leading-relaxed transition-all duration-300 ${
                    isActive ? "text-white opacity-100" : "text-white/50 group-hover:text-white/80"
                  }`}
                >
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Content & Showcase Area (Component 2) */}
        <div className="w-full max-w-[1096px] mx-auto h-auto lg:h-[419px] bg-brand-cream-light rounded-2xl border border-brand-charcoal/5 p-6 md:p-12 lg:p-[0_64px] flex flex-col lg:flex-row justify-between items-center gap-10 overflow-hidden relative transition-all duration-500">
          
          {/* Left Content Side */}
          <div className="flex flex-col justify-between items-start lg:max-w-[400px] w-full lg:h-[291px] z-10 py-6 lg:py-0">
            <div className="flex flex-col items-start gap-4">
              <h3 className="font-geist font-semibold text-[18px] leading-[25px] text-brand-charcoal tracking-[0.3px]">
                {TABS[activeIdx].title}
              </h3>
              <p className="font-geist font-normal text-[16px] leading-[26px] tracking-[-0.2px] text-brand-charcoal/80">
                {TABS[activeIdx].description}
              </p>
              
              {/* Tags */}
              <div className="flex flex-wrap gap-2 mt-2">
                {TABS[activeIdx].tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1.5 text-xs font-medium font-geist text-brand-charcoal border border-brand-charcoal/12 rounded"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Action Button */}
            <button className="mt-4  py-3 bg-brand-yellow hover:bg-brand-yellow-hover active:scale-[0.98] text-brand-charcoal font-geist font-medium text-base rounded-lg transition-all duration-300 shadow-md w-full sm:w-[211px] h-[51px] flex justify-center items-center cursor-pointer">
              {TABS[activeIdx].buttonText}
            </button>
          </div>

          {/* Right Visual Mockup Side */}
          <div className="w-full lg:w-[520px] h-[320px] sm:h-[380px] lg:h-[396px] relative overflow-visible lg:absolute lg:bottom-[-32px] lg:right-14 z-0 flex items-end">
            {TABS.map((tab, idx) => {
              let imgPath = "";
              if (idx === 0) imgPath = "";
              else if (idx === 1) imgPath = "/ai-machine-engine.webp";
              else if (idx === 2) imgPath = "/gap-analysis-2.webp";
              else if (idx === 3) imgPath = "/ai-auto-apply.webp";

              const isActive = activeIdx === idx;
              
              // Base image classes: absolute aligned to bottom.
              let imgClass = "w-full h-auto object-contain object-bottom select-none pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 lg:left-0 lg:translate-x-0";
              
              if (idx === 1) {
                // ai-machine-engine: 520px wide, 820px high (very tall, aligned bottom)
                imgClass = "w-full max-w-[520px] object-cover object-bottom select-none pointer-events-none absolute bottom-[-450px] left-1/2 -translate-x-1/2 lg:left-0 lg:translate-x-0 h-[600px] lg:h-[820px]";
              } else if (idx === 2) {
                // gap-analysis-2: 380px wide, 383px high (shifted right, drop-shadow-2xl, z-10)
                imgClass = "w-[300px] sm:w-[340px] lg:w-[380px] lg:h-[383px] object-contain object-bottom select-none pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 lg:left-auto lg:right-[-60px] lg:translate-x-0 drop-shadow-2xl z-10";
              } else if (idx === 3) {
                // ai-auto-apply: 520px wide, 373px high
                imgClass = "w-full max-w-[520px] h-auto object-contain object-bottom select-none pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 lg:left-0 lg:translate-x-0";
              }

              if (idx === 0) {
                return (
                  <div
                    key={tab.id}
                    className={`transition-all duration-500 ease-in-out absolute inset-x-0 bottom-0 top-0 flex items-end justify-center lg:justify-start ${
                      isActive
                        ? "opacity-100 translate-y-0 scale-100 pointer-events-auto z-10"
                        : "opacity-0 translate-y-8 scale-95 pointer-events-none z-0"
                    }`}
                  >
                    {/* Selected Resume Screen Mockup */}
                    <div className="w-full max-w-[520px] h-[396px] bg-white rounded-2xl p-4 sm:p-5 flex flex-col gap-4 shadow-[0px_229px_92px_rgba(0,0,0,0.01),0px_129px_77px_rgba(0,0,0,0.05),0px_57px_57px_rgba(0,0,0,0.09),0px_14px_31px_rgba(0,0,0,0.1)] border border-neutral-100 text-left font-plus-jakarta select-none">
                      {/* Header Title */}
                      <div className="flex flex-col gap-1 px-1.5">
                        <h4 className="text-zinc-950 font-semibold text-base leading-tight">
                          Optimize Your Resume
                        </h4>
                        <p className="text-neutral-500 text-sm leading-snug">
                          Your resume has been selected and is ready for AI optimization.
                        </p>
                      </div>

                      {/* File Card Container */}
                      <div className="bg-white border border-neutral-100 rounded-xl p-4 flex items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                          {/* File Icon */}
                          <div className="w-12 h-14 bg-slate-50 border border-slate-200 rounded p-2 flex flex-col justify-between relative flex-shrink-0">
                            <div className="w-6 h-0.5 bg-slate-300 rounded-full" />
                            <div className="w-8 h-0.5 bg-slate-200 rounded-full" />
                            <div className="w-7 h-0.5 bg-slate-200 rounded-full" />
                            <div className="w-8 h-0.5 bg-slate-200 rounded-full" />
                            <div className="w-5 h-0.5 bg-slate-200 rounded-full" />
                          </div>

                          {/* File Details */}
                          <div className="flex flex-col gap-1 min-w-0">
                            <span className="text-zinc-950 text-[10px] md:text-sm font-medium truncate">
                              Jay_Pawar_Product_Resume.pdf
                            </span>
                            <div className="flex items-center gap-2">
                              <span className="bg-green-100 text-green-600 font-inter font-bold text-[8px] leading-tight px-1.5 py-0.5 rounded">
                                ATS Score:
                              </span>
                              <span className="text-slate-500 font-inter text-xs">
                                Updated 1 week ago
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Close button */}
                        <button className="w-6 h-6 flex items-center justify-center text-neutral-500 hover:text-neutral-900 transition-colors flex-shrink-0 cursor-pointer">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </button>
                      </div>

                      {/* Bottom Grey Panel */}
                      <div className="bg-neutral-50 rounded-2xl p-4 flex flex-row justify-between items-start gap-4 flex-grow">
                        {/* Checklist */}
                        <div className="flex flex-col gap-2 flex-grow">
                          <h5 className="text-zinc-950 font-semibold text-sm">
                            What we’ll improve
                          </h5>
                          <ul className="flex flex-col gap-1.5">
                            {[
                              "ATS readability improvements",
                              "Better structure & formatting",
                              "AI-written bullet enhancements",
                              "Resume strength analysis",
                            ].map((item, index) => (
                              <li key={index} className="flex items-center gap-2 text-slate-700 text-[10px] sm:text-xs font-medium">
                                <span className="w-4 h-4 rounded-full bg-neutral-100 flex items-center justify-center flex-shrink-0">
                                  <svg className="w-2.5 h-2.5 text-green-600" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                  </svg>
                                </span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Mini Resume Card */}
                        <div className="w-[110px] h-full flex items-center justify-center flex-shrink-0">
                          <div className="w-[88px] h-[106px] bg-white border border-neutral-100 shadow-[0px_1px_2px_rgba(0,0,0,0.05)] rounded p-2.5 flex flex-col gap-2 relative">
                            <span className="text-neutral-500 font-medium text-[8px] tracking-wide select-none leading-none">
                              JAY PAWAR
                            </span>
                            <div className="flex flex-col gap-1.5">
                              {/* Section 1 */}
                              <div className="flex flex-col gap-1">
                                <div className="w-12 h-0.5 bg-border rounded-full" />
                                <div className="w-14 h-0.5 bg-neutral-100 rounded-full" />
                                <div className="w-11 h-0.5 bg-neutral-100 rounded-full" />
                                <div className="w-14 h-0.5 bg-neutral-100 rounded-full" />
                              </div>
                              {/* Section 2 */}
                              <div className="flex flex-col gap-1 mt-1">
                                <div className="w-8 h-0.5 bg-border rounded-full" />
                                <div className="w-14 h-0.5 bg-neutral-100 rounded-full" />
                                <div className="w-12 h-0.5 bg-neutral-100 rounded-full" />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <div
                  key={tab.id}
                  className={`transition-all duration-500 ease-in-out absolute inset-x-0 bottom-0 top-0 flex items-end ${
                    isActive
                      ? "opacity-100 translate-y-0 scale-100 pointer-events-auto"
                      : "opacity-0 translate-y-8 scale-95 pointer-events-none"
                  }`}
                >
                  <Image
                    src={imgPath}
                    alt={tab.label}
                    className={imgClass}
                    width={800}
                    height={600}
                  />
                  {/* Floating card for Gap Analysis */}
                  {idx === 2 && isActive && (
                    <Image
                      src="/gap-analysis-1.webp"
                      alt="Missing Keywords"
                      className="absolute bottom-20 left-2/3 translate-x-[250px] lg:translate-x-20 lg:-left-[108px] w-[200px] sm:w-[240px] lg:w-[275px] lg:h-[130px] object-contain shadow-2xl rounded-xl z-20 animate-fade-in select-none pointer-events-none transition-all"
                      width={340}
                      height={300}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </motion.section>
  );
}
