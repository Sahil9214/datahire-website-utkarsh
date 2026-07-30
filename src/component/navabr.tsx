"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { easeOutExpo, transition } from "@/lib/motion";

import {NAV_LINKS  } from "@/constants/common/navbar";

export default function Navbar() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  
  // Prevent scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMobileMenuOpen]);

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: easeOutExpo }}
      className="sticky top-0 z-50 w-full bg-white border-b border-brand-charcoal/10 transition-shadow duration-300 hover:shadow-[0_4px_30px_rgba(0,0,0,0.02)]"
    >
      <div className="max-w-[1280px]  mx-auto h-20 flex items-center justify-between px-4 select-none">
        
        {/* Left Section: Logo & Brand */}
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2 group cursor-pointer" aria-label="DataHire Home">
            {/* Styled Logo SVG with brand-logo-yellow base */}
            <div className="relative w-[23.31px] h-[23.72px] bg-brand-logo-yellow rounded-[5px] flex items-center justify-center overflow-hidden transition-all duration-300 group-hover:scale-105 shadow-sm group-hover:shadow">
             <Image src={"/logo.svg"} alt="logo" height={24} width={24} />
            </div>
            
            {/* Brand Title */}
            <div className="flex items-center gap-1 font-sans">
              <span className="font-medium text-[18px] leading-[24px] tracking-tight text-[#000000]">
                DataHire
              </span>
              {/* AI Badge */}
              <span className="flex items-center justify-center w-5 h-5 bg-black text-[#FFFFFF] text-[12px] font-medium rounded-[6px] tracking-wider transform transition-transform duration-300 group-hover:scale-105">
                AI
              </span>
            </div>
          </Link>
        </div>

        {/* Center Section: Navigation Links (Desktop) */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-8" aria-label="Desktop navigation">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.label}
                href={link.href}
                className={`font-inter text-sm font-medium transition-colors duration-200 relative group py-2 ${
                  isActive ? "text-brand-charcoal" : "text-brand-charcoal/85 hover:text-brand-charcoal"
                }`}
              >
                {link.label}
                <span className={`absolute bottom-0 left-0 h-0.5 bg-brand-yellow transition-all duration-200 ${
                  isActive ? "w-full" : "w-0 group-hover:w-full"
                }`} />
              </Link>
            );
          })}
        </nav>

        {/* Right Section: Language switcher & CTA Actions */}
        <div className="flex items-center gap-4 sm:gap-6">
          
          {/* Desktop Actions */}
          <div className="hidden sm:flex items-center gap-4">
            <Link
              href="#login"
              className="font-inter text-sm font-medium text-brand-charcoal hover:text-black transition-colors duration-200 px-3 py-2"
            >
              Login
            </Link>
            <Link
              href="#signup"
              className="font-geist text-[15px] font-semibold text-brand-charcoal bg-brand-yellow rounded-lg px-5 py-3 h-11 flex items-center justify-center hover:bg-brand-yellow/90 transition-all duration-200 shadow-sm hover:shadow"
            >
              <motion.span whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="inline-block">
                Sign Up
              </motion.span>
            </Link>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="flex md:hidden items-center justify-center p-2 rounded-lg text-brand-charcoal hover:bg-neutral-100 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-yellow/35"
            aria-expanded={isMobileMenuOpen}
            aria-label="Toggle menu"
          >
            <div className="relative w-6 h-6 flex flex-col justify-center gap-1.5 items-center">
              <span 
                className={`block h-0.5 w-5 bg-current rounded transition-transform duration-300 origin-center ${
                  isMobileMenuOpen ? "rotate-45 translate-y-[8px]" : ""
                }`} 
              />
              <span 
                className={`block h-0.5 w-5 bg-current rounded transition-opacity duration-300 ${
                  isMobileMenuOpen ? "opacity-0" : "opacity-100"
                }`} 
              />
              <span 
                className={`block h-0.5 w-5 bg-current rounded transition-transform duration-300 origin-center ${
                  isMobileMenuOpen ? "-rotate-45 -translate-y-[8px]" : ""
                }`} 
              />
            </div>
          </button>
        </div>
      </div>

      <AnimatePresence>
      {isMobileMenuOpen && (
      <motion.div
        className="fixed inset-0 z-40 bg-neutral-900/30 backdrop-blur-sm md:hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        onClick={() => setIsMobileMenuOpen(false)}
      >
        <motion.aside
          className="absolute right-0 top-0 bottom-0 w-4/5 max-w-sm bg-white shadow-2xl p-6 flex flex-col justify-between"
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          transition={transition.smooth}
          onClick={(e) => e.stopPropagation()}
        >
          <div>
            {/* Mobile Header: Logo & Close */}
            <div className="flex items-center justify-between border-b border-neutral-100 pb-4 mb-6">
              <Link 
                href="/" 
                className="flex items-center gap-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <div className="w-[23.31px] h-[23.72px] bg-brand-logo-yellow rounded-[5px] flex items-center justify-center">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-black transform -rotate-12">
                    <path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" fill="currentColor" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div className="flex items-center gap-1 font-sans">
                  <span className="font-medium text-[18px] leading-[24px] text-black">
                    DataHire
                  </span>
                  <span className="flex items-center justify-center w-5 h-5 bg-black text-white text-[12px] font-medium rounded-[6px]">
                    AI
                  </span>
                </div>
              </Link>
              <button 
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-1 rounded-lg text-neutral-400 hover:text-brand-charcoal hover:bg-neutral-100 transition-colors"
                aria-label="Close menu"
              >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Mobile Navigation Links */}
            <nav className="flex flex-col gap-2" aria-label="Mobile navigation">
              {NAV_LINKS.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`font-inter text-base font-medium px-4 py-3 rounded-lg transition-colors duration-150 ${
                      isActive
                        ? "text-brand-charcoal bg-brand-yellow/10 font-semibold"
                        : "text-brand-charcoal/85 hover:text-brand-charcoal hover:bg-neutral-50"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Mobile Footer: CTA buttons & standard links */}
          <div className="border-t border-neutral-100 pt-6 mt-auto flex flex-col gap-3">
            <Link
              href="#login"
              onClick={() => setIsMobileMenuOpen(false)}
              className="w-full text-center font-inter text-base font-medium text-brand-charcoal border border-neutral-200 rounded-lg py-3 hover:bg-neutral-50 transition-colors"
            >
              Login
            </Link>
            <Link
              href="#signup"
              onClick={() => setIsMobileMenuOpen(false)}
              className="w-full text-center font-geist text-base font-semibold text-brand-charcoal bg-brand-yellow rounded-lg py-3 hover:bg-brand-yellow/90 transition-all active:scale-[0.99] shadow"
            >
              Sign Up
            </Link>
          </div>
        </motion.aside>
      </motion.div>
      )}
      </AnimatePresence>
    </motion.header>
  );
}
