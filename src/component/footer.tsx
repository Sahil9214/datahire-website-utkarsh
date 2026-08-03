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

  return (
    <footer className="w-full px-4 md:px-6 mt-auto">
      <div className="container flex flex-col gap-6 select-none">
        
        {/* Main Footer Card */}
        <div 
        style={{
            backgroundImage:  `url("/footer.webp")`,    
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
        }}
        className="relative w-full   border border-white/5 overflow-hidden px-6 py-12 md:p-16 flex flex-col justify-between gap-16 isolation-isolate">
          
       

          {/* Top Section: Heading and CTA Buttons */}
          <div className="z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-8 lg:gap-16 w-full">
            
            {/* Title & Badge Wrap */}
            <div className="flex flex-col items-start gap-4 max-w-[750px]">
              
              {/* Badge: Get Started with AI */}
              <div className="flex items-center gap-2 px-3 py-1.5 border border-brand-cream/12 rounded bg-white/5 backdrop-blur-sm select-none">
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
                className="font-geist text-base font-semibold text-brand-dark bg-[#FAF7F5] rounded-lg px-6 py-3.5 h-[51.2px] flex items-center justify-center hover:bg-brand-yellow/90 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 shadow-lg hover:shadow-brand-yellow/10 whitespace-nowrap"
              >
                Start with free plan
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
                <span className="font-medium text-lg leading-[24px] tracking-tight text-white">
                  DataHire
                </span>
                <span className="flex items-center justify-center w-5 h-5 bg-white text-brand-dark text-xs font-medium rounded-[6px]">
                  AI
                </span>
              </div>
            </Link>

            {/* Menu Links */}
            <nav className="flex items-center gap-6 sm:gap-8 flex-wrap justify-center" aria-label="Footer navigation">
              {[
                { label: "Privacy Policy", href: "/privacy-policy" },
                { label: "Terms & conditions", href: "/terms-and-conditions" },
                { label: "Contact", href: "/support" },
              ].map(({ label, href }) => (
                <Link
                  key={label}
                  href={href}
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
          © 2026 DataHire.ai — AI-Powered Hiring Intelligence Platform.
          </p>
        </div>
      </div>
    </footer>
  );
}
