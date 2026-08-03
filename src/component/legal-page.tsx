"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { LegalDocument } from "@/constants/legal/types";

interface LegalPageProps {
  legalDocument: LegalDocument;
  badge: string;
}

const SCROLL_OFFSET = 140;

function getSectionLabel(title: string) {
  return title.replace(/^\d+\.\s*/, "");
}

export default function LegalPage({ legalDocument, badge }: LegalPageProps) {
  const pathname = usePathname();
  const isPrivacy = pathname === "/privacy-policy";
  const [activeSectionId, setActiveSectionId] = useState(legalDocument.sections[0]?.id ?? "");

  useEffect(() => {
    const sectionElements = legalDocument.sections
      .map((section) => document.getElementById(section.id))
      .filter((el): el is HTMLElement => el !== null);

    if (sectionElements.length === 0) return;

    const updateActiveSection = () => {
      let currentId = legalDocument.sections[0].id;

      for (const section of legalDocument.sections) {
        const el = document.getElementById(section.id);
        if (el && el.getBoundingClientRect().top <= SCROLL_OFFSET) {
          currentId = section.id;
        }
      }

      setActiveSectionId(currentId);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible.length > 0) {
          setActiveSectionId(visible[0].target.id);
          return;
        }

        updateActiveSection();
      },
      {
        rootMargin: `-${SCROLL_OFFSET}px 0px -55% 0px`,
        threshold: 0,
      }
    );

    sectionElements.forEach((el) => observer.observe(el));
    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateActiveSection);
    };
  }, [legalDocument.sections]);

  const sidebarLinkClass = (sectionId: string) =>
    `font-plus-jakarta text-sm py-1 block leading-snug transition-colors duration-200 ${
      activeSectionId === sectionId
        ? "text-brand-charcoal font-semibold"
        : "text-muted hover:text-brand-charcoal"
    }`;

  const mobilePillClass = (sectionId: string) =>
    `font-plus-jakarta text-xs rounded-md px-2.5 py-1.5 border transition-colors duration-200 ${
      activeSectionId === sectionId
        ? "bg-brand-charcoal text-white border-brand-charcoal font-medium"
        : "bg-white text-muted border-brand-charcoal/10 hover:border-brand-yellow/60 hover:text-brand-charcoal"
    }`;

  return (
    <div className="w-full bg-brand-cream flex flex-col items-center px-4 md:px-[108px]">
      <section className="container bg-white border-x border-b border-border py-12 md:py-20 lg:pt-[100px] lg:pb-16 px-4 md:px-[64px] flex flex-col gap-10 md:gap-14">
        {/* Header */}
        <div className="w-full max-w-[725px] mx-auto flex flex-col items-center gap-6 text-center">
          <div className="flex items-center gap-2.5 px-3 py-1.5 border border-brand-charcoal/10 rounded bg-white shadow-sm select-none">
            <span className="w-2.5 h-2.5 bg-brand-yellow rounded-sm" />
            <span className="font-geist font-medium text-sm text-brand-charcoal tracking-wide">
              {badge}
            </span>
          </div>

          <h1 className="font-geist font-medium text-3xl sm:text-4xl md:text-[44px] md:leading-[53px] text-brand-charcoal tracking-[-0.06em] leading-tight">
            {legalDocument.title}
          </h1>

          <p className="font-plus-jakarta text-sm sm:text-base leading-relaxed text-muted max-w-[560px]">
            {legalDocument.subtitle}
          </p>

          <p className="font-geist text-xs font-medium uppercase tracking-wider text-brand-charcoal/50">
            Last updated {legalDocument.lastUpdated}
          </p>
        </div>

        {/* Content layout: sidebar + article */}
        <div className="w-full grid lg:grid-cols-[220px_minmax(0,1fr)] gap-10 lg:gap-16 items-start">
          {/* Sticky table of contents */}
          <nav
            className="lg:sticky lg:top-28 hidden lg:block"
            aria-label="Table of contents"
          >
            <p className="font-geist font-medium text-xs uppercase tracking-wider text-brand-charcoal/50 mb-4">
              On this page
            </p>
            <ol className="flex flex-col gap-1 border-l border-border pl-4">
              {legalDocument.sections.map((section) => (
                <li
                  key={section.id}
                  className={`relative transition-colors duration-200 ${
                    activeSectionId === section.id
                      ? "before:absolute before:-left-4 before:top-1 before:bottom-1 before:w-0.5 before:bg-brand-charcoal before:rounded-full"
                      : ""
                  }`}
                >
                  <a
                    href={`#${section.id}`}
                    className={sidebarLinkClass(section.id)}
                    aria-current={activeSectionId === section.id ? "true" : undefined}
                  >
                    {getSectionLabel(section.title)}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          {/* Mobile TOC */}
          <nav
            className="lg:hidden w-full border border-brand-charcoal/10 rounded-xl p-5 bg-brand-cream/50"
            aria-label="Table of contents"
          >
            <p className="font-geist font-medium text-sm text-brand-charcoal mb-3">
              Jump to section
            </p>
            <div className="flex flex-wrap gap-2">
              {legalDocument.sections.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className={mobilePillClass(section.id)}
                  aria-current={activeSectionId === section.id ? "true" : undefined}
                >
                  {getSectionLabel(section.title)}
                </a>
              ))}
            </div>
          </nav>

          {/* Article */}
          <article className="min-w-0 flex flex-col gap-6">
            {legalDocument.sections.map((section, sectionIndex) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-28 border border-brand-charcoal/10 rounded-xl p-6 sm:p-8 bg-brand-cream/30 hover:border-brand-charcoal/15 transition-colors"
              >
                <div className="flex items-start gap-4 mb-5">
                  <span className="font-geist font-medium text-sm text-brand-gold shrink-0 tabular-nums">
                    {String(sectionIndex + 1).padStart(2, "0")}
                  </span>
                  <h2 className="font-geist font-medium text-lg sm:text-xl text-brand-charcoal tracking-tight leading-snug">
                    {getSectionLabel(section.title)}
                  </h2>
                </div>

                <div className="space-y-4 pl-0 sm:pl-9">
                  {section.paragraphs?.map((paragraph, index) => (
                    <p
                      key={index}
                      className="font-plus-jakarta text-sm sm:text-[15px] leading-relaxed text-muted"
                    >
                      {paragraph}
                    </p>
                  ))}

                  {section.list && (
                    <ul className="space-y-2.5">
                      {section.list.map((item, index) => (
                        <li
                          key={index}
                          className="font-plus-jakarta text-sm sm:text-[15px] leading-relaxed text-muted flex gap-3"
                        >
                          <span className="w-1 h-1 rounded-full bg-brand-yellow shrink-0 mt-2.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {section.paragraphsAfterList?.map((paragraph, index) => (
                    <p
                      key={index}
                      className="font-plus-jakarta text-sm sm:text-[15px] leading-relaxed text-muted"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </section>
            ))}
          </article>
        </div>

        {/* Footer links */}
        <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-border">
          <p className="font-geist text-sm text-brand-charcoal/50">
            Related documents
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/privacy-policy"
              className={`font-plus-jakarta text-sm px-4 py-2 rounded-lg border transition-colors ${
                isPrivacy
                  ? "bg-brand-yellow/15 border-brand-yellow/40 text-brand-charcoal font-medium"
                  : "border-brand-charcoal/10 text-muted hover:border-brand-charcoal/25 hover:text-brand-charcoal"
              }`}
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-and-conditions"
              className={`font-plus-jakarta text-sm px-4 py-2 rounded-lg border transition-colors ${
                !isPrivacy
                  ? "bg-brand-yellow/15 border-brand-yellow/40 text-brand-charcoal font-medium"
                  : "border-brand-charcoal/10 text-muted hover:border-brand-charcoal/25 hover:text-brand-charcoal"
              }`}
            >
              Terms of Service
            </Link>
            <Link
              href="/support"
              className="font-plus-jakarta text-sm px-4 py-2 rounded-lg border border-brand-charcoal/10 text-muted hover:border-brand-charcoal/25 hover:text-brand-charcoal transition-colors"
            >
              Contact Support
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
