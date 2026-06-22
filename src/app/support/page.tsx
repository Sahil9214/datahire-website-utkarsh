import type { Metadata } from "next";
import LineBar from "@/component/lineBar";
import SupportForm from "@/component/supportForm";

export const metadata: Metadata = {
  title: "Support & Help Center - DataHire.ai",
  description: "Get in touch with the AI hiring platform built for tech talent. Contact DataHire customer support for any questions or inquiries.",
};

export default function SupportPage() {
  return (
    <div className="w-full bg-[#FAF7F5] flex flex-col items-center px-4 md:px-[108px]">
      {/* Main Border Box container */}
      <div className="w-full max-w-[1280px] border-x border-b border-[#E5E5E5] flex flex-col items-center pt-16 md:pt-[100px] pb-16 md:pb-[64px] px-4 md:px-[64px] gap-10 md:gap-[56px]">
        
        {/* Title & Subtitle Section */}
        <div className="flex flex-col items-center gap-6 max-w-[800px] text-center">
          <h1 className="font-plus-jakarta font-medium text-4xl sm:text-5xl lg:text-[64px] leading-tight lg:leading-[76px] text-[#251B18] tracking-tight lg:tracking-[-0.8px]">
            Get in touch with the AI hiring platform built for tech talent
          </h1>
          <p className="font-plus-jakarta font-normal text-sm sm:text-base lg:text-[18px] leading-relaxed lg:leading-[28px] text-[#33312F] text-center max-w-[580px]">
            We'd love to hear from you — whether you have a question about our AI job matching software, need help with resume screening automation, or want to know more about our AI hiring software pricing.
          </p>
        </div>

        {/* Support Form Card */}
        <SupportForm />
      </div>

      {/* LineBar at the bottom */}
      <LineBar />
    </div>
  );
}
