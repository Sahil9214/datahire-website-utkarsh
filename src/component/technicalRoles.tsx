import React from "react";
import { DatabaseIcon, CpuIcon, CloudIcon, BarChartIcon } from "./icons";
import { TECHNICAL_ROLES } from "@/constants/home/technical-roles";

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
      {/* Content wrapper */}
      <div className="flex flex-col items-center gap-5 w-full max-w-[1096px]">
        {/* Title */}
        <h3 className="font-geist font-medium text-base leading-[27px] text-[#33312F] text-center">
          Built for high-demand technical roles
        </h3>

        {/* Roles Badges Row */}
        <div className="flex flex-wrap justify-center items-center gap-4 w-full">
          {TECHNICAL_ROLES.map((role) => {
            const IconComponent = ICON_MAP[role.iconName];
            return (
              <div
                key={role.title}
                className={`flex flex-row items-center p-2 pr-4 gap-4 h-14 bg-black/[0.05] hover:bg-black/[0.08] rounded-lg transition-colors duration-250 w-full sm:w-auto ${role.widthClass}`}
              >
                {/* Icon Container */}
                <div className="flex items-center justify-center w-10 h-10 bg-black rounded-lg flex-shrink-0">
                  <IconComponent className="w-5 h-5 text-[#F97316]" />
                </div>
                {/* Title */}
                <span className="font-geist font-medium text-[18px] leading-[23px] text-black whitespace-nowrap">
                  {role.title}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
