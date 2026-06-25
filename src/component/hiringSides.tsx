import React from "react";
import { HIRING_SIDES_FEATURES } from "@/constants/home/hiring-sides";

export default function HiringSides() {
  const features = HIRING_SIDES_FEATURES;
  // fixing things
  return (
    <section
      id="two-sides"
      className="w-full max-w-[1280px] mx-auto bg-white py-12 md:py-20 lg:pt-[100px] lg:pb-[64px] px-4 md:px-[64px] flex flex-col items-center justify-center gap-10 md:gap-[56px] border border-[#E5E5E5]"
    >
      {/* Header Block / Blur container */}
      <div className="w-full max-w-[725px] flex flex-col items-center justify-center gap-6">
        {/* Badge */}
        <div className="flex items-center gap-2.5 px-3 py-1.5 border border-[#251B18]/10 rounded bg-white shadow-sm select-none">
          <span className="w-2.5 h-2.5 bg-brand-yellow rounded-sm" />
          <span className="font-geist font-medium text-sm text-[#251B18] tracking-wide">
            Your AI hiring Assistant
          </span>
        </div>

        {/* Title */}
        <h2 className="font-geist flex flex-col font-medium text-3xl sm:text-4xl md:text-[50px] lg:text-[60px] lg:leading-[72px] text-[#251B18] text-center tracking-[-0.05em] leading-tight max-w-[676px]">
          <span>One platform.</span>
          <span>Two sides of hiring.</span> 
        </h2>
      </div>

      {/* Cards Wrapper */}
      <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Card 1: For job seekers (Dark glassmorphic gradient card) */}
        <div
          id="job-seekers"
          className="relative overflow-hidden p-4 md:p-6 flex flex-col justify-between min-h-[489px] transition-all duration-300 hover:shadow-[0_12px_40px_rgba(34,25,22,0.15)] group"
        >
       
          <div 
            className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105 z-0"
            style={{ backgroundImage: 'url("/hiring-job-seeker.webp")' }}
          />

          {/* Content Wrapper */}
          <div className="relative z-10 flex flex-col gap-8 h-full justify-between">
            {/* Header Area */}
            <div className="flex flex-col items-start gap-4">
              {/* Card Badge */}
              <div className="flex gap-2 items-center px-3 py-1.5 border border-white/20 rounded bg-white/5 backdrop-blur-sm select-none">
              <span className="w-2.5 h-2.5 bg-[#F2B11C]"></span>
                <span className="font-geist font-medium text-xs text-white uppercase tracking-wider">
                  For job seekers
                </span>
              </div>

              {/* Title */}
              <h3 className="font-geist font-medium text-2xl sm:text-3xl lg:text-[32px] leading-snug text-[#FAF7F5] tracking-[-0.05em] max-w-[488px]">
                Land your next role with less effort
              </h3>

              {/* Description */}
              <p className="font-geist font-normal text-sm sm:text-base leading-relaxed text-[#FAF7F5]/80 max-w-[488px]">
                Our smart productivity features use AI to automate tasks, prioritize work, and reduce manual effort across your job search.
              </p>
            </div>

            {/* List Wrap */}
            <ul className="flex flex-col gap-3.5 my-2">
              {features.map((feature, idx) => (
                <li key={idx} className="flex items-center gap-3">
                  <div className="flex-shrink-0 w-5 h-5 rounded-full bg-brand-yellow/20 flex items-center justify-center">
                    <TickMark fill="#FAF7F5" />
                  </div>
                  <span className="font-geist font-medium text-sm sm:text-base text-[#FAF7F5]">
                    {feature}
                  </span>
                </li>
              ))}
            </ul>

            {/* Button Wrap */}
            <div className="mt-4">
              <a
                href="#signup"
                className="inline-flex items-center justify-center px-6 py-3.5 bg-[#FAF7F5] text-[#09090B] font-geist font-semibold text-base rounded-lg transition-all duration-300 hover:bg-white hover:scale-[1.02] hover:shadow-[0_4px_20px_rgba(250,247,245,0.15)] active:scale-[0.98] w-full sm:w-auto"
              >
                Start 14 Days Free Trial
              </a>
            </div>
          </div>
        </div>

        {/* Card 2: For employers (Light cream card) */}
        <div
          id="employers"
          className="relative overflow-hidden p-4 md:p-6 bg-brand-cream border border-brand-charcoal/5 flex flex-col justify-between min-h-[489px] transition-all duration-300 hover:shadow-[0_12px_40px_rgba(37,27,24,0.05)] hover:border-brand-yellow/20 group"
        >
          {/* Tech Grid Pattern overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(37,27,24,0.01)_1px,transparent_1px),linear-gradient(to_bottom,rgba(37,27,24,0.01)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none z-0" />

          {/* Content Wrapper */}
          <div className="relative z-10 flex flex-col gap-8 h-full justify-between">
            {/* Header Area */}
            <div className="flex flex-col items-start gap-4">
              {/* Card Badge */}
              <div className="flex gap-2 items-center px-3 py-1.5 border border-brand-charcoal/10 rounded bg-white shadow-sm select-none">
                <span className="w-2.5 h-2.5 bg-[#F2B11C]"></span>
                <span className="font-geist font-medium text-xs text-brand-charcoal uppercase tracking-wider">
                  For employers
                </span>
              </div>

              {/* Title */}
              <h3 className="font-geist font-medium text-2xl sm:text-3xl lg:text-[32px] leading-snug text-[#251B18] tracking-[-0.05em] max-w-[488px]">
                Discover quality candidates in mins.
              </h3>

              {/* Description */}
              <p className="font-geist font-normal text-sm sm:text-base leading-relaxed text-[#251B18]/80 max-w-[488px]">
                Our smart productivity features use AI to automate tasks, prioritize work, and reduce manual effort across your hiring process.
              </p>
            </div>

            {/* List Wrap */}
            <ul className="flex flex-col gap-3.5 my-2">
              {features.map((feature, idx) => (
                <li key={idx} className="flex items-center gap-3">
                  <div className="flex-shrink-0 w-5 h-5 rounded-full bg-[#F2B11C]/20 flex items-center justify-center">
                    <TickMark fill="#00063D" />
                  </div>
                  <span className="font-geist font-medium text-sm sm:text-base text-brand-charcoal">
                    {feature}
                  </span>
                </li>
              ))}
            </ul>

            {/* Button Wrap */}
            <div className="mt-4">
              <a
                href="#signup"
                className="inline-flex items-center justify-center px-6 py-3.5 bg-brand-yellow text-brand-charcoal font-geist font-semibold text-base rounded-lg transition-all duration-300 hover:bg-brand-yellow/90 hover:scale-[1.02] hover:shadow-[0_4px_20px_rgba(242,177,28,0.25)] active:scale-[0.98] w-full sm:w-auto"
              >
                Start 14 Days Free Trial
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export function TickMark({ fill = "#00063D" }: { fill?: string }) {
  return (
    <svg width="11" height="10" viewBox="0 0 11 10" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M4.7997 9.26962C4.76787 9.26952 4.73638 9.26302 4.70722 9.25022C4.67806 9.23742 4.65185 9.21882 4.63024 9.19542L0.0613053 4.25316C0.0308553 4.22021 0.0106656 4.1791 0.00320556 4.13485C-0.00424444 4.0906 0.00135553 4.04514 0.0193355 4.00403C0.0373255 3.96293 0.0668952 3.92795 0.104445 3.90339C0.141995 3.87883 0.185896 3.86574 0.230766 3.86574H2.43C2.46302 3.86575 2.49565 3.87283 2.5257 3.88653C2.55575 3.90022 2.58251 3.92019 2.60418 3.9451L4.13114 5.70182C4.29616 5.34902 4.61561 4.76172 5.1762 4.046C6.00494 2.98792 7.54644 1.43182 10.1837 0.0270783C10.2347 -6.17038e-05 10.294 -0.00711181 10.3499 0.00733819C10.4058 0.0217782 10.4543 0.0566684 10.4857 0.105108C10.5172 0.153548 10.5293 0.212018 10.5198 0.268968C10.5102 0.325928 10.4796 0.377228 10.4341 0.412738C10.424 0.420608 9.40724 1.22138 8.23694 2.68813C7.15994 4.0379 5.72814 6.24502 5.02364 9.09432C5.01126 9.14432 4.98248 9.18882 4.94188 9.22062C4.90127 9.25242 4.85126 9.26962 4.7997 9.26962Z" fill={fill}/>
    </svg>
  );
}