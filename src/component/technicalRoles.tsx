"use client";

import React from "react";
import { motion } from "framer-motion";
import { DatabaseIcon, CpuIcon, CloudIcon, BarChartIcon } from "./icons";
import { TECHNICAL_ROLES } from "@/constants/home/technical-roles";
import { ScrollReveal, ScrollRevealStagger, StaggerItem } from "@/component/scroll-reveal";
import { transition } from "@/lib/motion";

const ICON_MAP = {
  database: DatabaseIcon,
  cpu: CpuIcon,
  cloud: CloudIcon,
  "bar-chart": BarChartIcon,
} as const;

export default function TechnicalRoles() {
  return (
    <section
      className="w-full max-w-[1280px] mx-auto bg-white border border-[#E5E5E5] flex flex-col justify-center items-center py-10 md:py-14 px-4 gap-6 select-none"
    >
      <div className="flex flex-col items-center gap-5 w-full max-w-[1096px]">
        <ScrollReveal>
          <h3 className="font-geist font-medium text-base leading-[27px] text-[#33312F] text-center">
            Built for high-demand technical roles
          </h3>
        </ScrollReveal>

        <ScrollRevealStagger className="flex flex-wrap justify-center items-center gap-4 w-full" stagger={0.07}>
          {TECHNICAL_ROLES.map((role) => {
            const IconComponent = ICON_MAP[role.iconName];
            return (
              <StaggerItem key={role.title}>
                <motion.div
                  whileHover={{ y: -3, scale: 1.02 }}
                  transition={transition.fast}
                  className={`flex flex-row items-center p-2 pr-4 gap-4 h-14 bg-black/[0.05] hover:bg-black/[0.08] rounded-lg w-full sm:w-auto ${role.widthClass}`}
                >
                  <motion.div
                    className="flex items-center justify-center w-10 h-10 bg-black rounded-lg flex-shrink-0"
                    whileHover={{ rotate: [0, -6, 6, 0] }}
                    transition={{ duration: 0.45 }}
                  >
                    <IconComponent className="w-5 h-5 text-[#F97316]" />
                  </motion.div>
                  <span className="font-geist font-medium text-[18px] leading-[23px] text-black whitespace-nowrap">
                    {role.title}
                  </span>
                </motion.div>
              </StaggerItem>
            );
          })}
        </ScrollRevealStagger>
      </div>
    </section>
  );
}
