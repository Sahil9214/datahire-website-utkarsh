"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

export default function Footer() {
  const pathname = usePathname();
  const isEmployers = pathname === "/employers";

  const headingText = isEmployers
    ? "Start finding better candidates today for free."
    : "Achieve More with Intelligent Hiring";

  const btn1Text = isEmployers ? "Post jobs for free" : "Start 14 Days Free Trial";
  const btn2Text = isEmployers ? "Track your applications" : "Try a Demo";

  return (
    <footer className="w-full px-4 md:px-6 mt-auto">
      <div className="max-w-[1280px] mx-auto flex flex-col gap-6 select-none">
        
        {/* Main Footer Card */}
        <div 
        style={{
            backgroundImage:  `url("/footer.webp")`,    
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
        }}
        className="relative w-full   border border-white/5 overflow-hidden px-6 py-12 md:p-16 flex flex-col justify-between gap-16 isolation-isolate">
          
          {/* Decorative Vector Lines SVG Background */}
          {/* <div className="absolute inset-0 z-0 opacity-15 pointer-events-none select-none">
            <svg
              className="w-full h-full object-cover"
              viewBox="0 0 1440 542"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              preserveAspectRatio="xMidYMid slice"
            >
              <path
                d="M-100 480 C 300 380, 500 500, 900 320 C 1200 180, 1300 250, 1600 120"
                stroke="url(#paint0_linear_footer)"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M-50 510 C 350 410, 550 470, 950 350 C 1250 210, 1350 220, 1650 150"
                stroke="url(#paint0_linear_footer)"
                strokeWidth="1.5"
                strokeOpacity="0.5"
                strokeLinecap="round"
              />
              <path
                d="M-150 450 C 250 350, 450 530, 850 290 C 1150 150, 1250 280, 1550 90"
                stroke="url(#paint1_linear_footer)"
                strokeWidth="1"
                strokeOpacity="0.3"
                strokeLinecap="round"
              />
              <defs>
                <linearGradient id="paint0_linear_footer" x1="0" y1="542" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#F2B11C" />
                  <stop offset="1" stopColor="#F2B11C" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="paint1_linear_footer" x1="0" y1="542" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#FFFFFF" />
                  <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
                </linearGradient>
              </defs>
            </svg>
          </div> */}

          {/* Top Section: Heading and CTA Buttons */}
          <div className="z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-8 lg:gap-16 w-full">
            
            {/* Title & Badge Wrap */}
            <div className="flex flex-col items-start gap-4 max-w-[750px]">
              
              {/* Badge: Get Started with AI */}
              <div className="flex items-center gap-2 px-3 py-1.5 border border-[#FAF7F5]/12 rounded bg-white/5 backdrop-blur-sm select-none">
                <span className="w-2.5 h-2.5 bg-brand-yellow rounded-sm shadow-sm" />
                <span className="font-geist font-medium text-xs md:text-sm text-brand-cream tracking-wide">
                  Get Started with AI
                </span>
              </div>

              {/* Heading 2 */}
              <h2 className="font-geist font-medium text-3xl sm:text-4xl md:text-5xl lg:text-[60px] lg:line-height-[72px] text-white tracking-tight leading-[1.1] md:leading-[1.2] lg:letter-spacing-[-3px] max-w-[700px]">
                {headingText}
              </h2>
            </div>

            {/* CTA Button Wrap */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 sm:gap-5 min-w-fit">
              <Link
                href="#signup"
                className="font-geist text-base font-semibold text-brand-dark bg-brand-yellow rounded-lg px-6 py-3.5 h-[51.2px] flex items-center justify-center hover:bg-brand-yellow/90 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 shadow-lg hover:shadow-brand-yellow/10 whitespace-nowrap"
              >
                {btn1Text}
              </Link>
              <Link
                href="#demo"
                className="font-geist text-base font-semibold text-white border border-white/20 hover:border-white/40 rounded-lg px-6 py-3.5 h-[51.2px] flex items-center justify-center hover:bg-white/5 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 whitespace-nowrap"
              >
                {btn2Text}
              </Link>
            </div>
          </div>

          {/* Bottom Content: Logo & Submenu links */}
          <div className="z-10 border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-6 w-full">
            
            {/* Brand Logo & Tag */}
            <Link href="/" className="flex items-center gap-2 group cursor-pointer" aria-label="DataHire Home">
              <div className="relative w-[23.31px] h-[23.72px] bg-brand-logo-yellow rounded-[5px] flex items-center justify-center overflow-hidden transition-all duration-300 group-hover:scale-105 shadow-sm">
                <Image src="/logo.svg" alt="logo" height={24} width={24} />
              </div>
              <div className="flex items-center gap-1 font-sans">
                <span className="font-medium text-[18px] leading-[24px] tracking-tight text-white">
                  DataHire
                </span>
                <span className="flex items-center justify-center w-5 h-5 bg-white text-brand-dark text-[12px] font-medium rounded-[6px]">
                  AI
                </span>
              </div>
            </Link>

            {/* Menu Links */}
            <nav className="flex items-center gap-6 sm:gap-8 flex-wrap justify-center" aria-label="Footer navigation">
              {["Privacy Policy", "Terms & conditions", "Contact"].map((label) => (
                <Link
                  key={label}
                  href={`#${label.toLowerCase().replace(/\s+/g, "-")}`}
                  className="font-inter text-sm font-normal text-white/70 hover:text-white transition-colors duration-200 relative group py-1"
                >
                  {label}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-brand-yellow transition-all duration-200 group-hover:w-full" />
                </Link>
              ))}
            </nav>
          </div>
        </div>

        {/* Copyright Line */}
        <div className="w-full flex justify-center py-4">
          <p className="font-geist font-medium text-xs md:text-sm text-brand-charcoal text-center tracking-normal">
            &copy;DataHire.ai 2026. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
