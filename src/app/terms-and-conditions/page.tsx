import type { Metadata } from "next";
import LineBar from "@/component/lineBar";
import LegalPage from "@/component/legal-page";
import { TERMS_OF_SERVICE } from "@/constants/legal/terms-of-service";

export const metadata: Metadata = {
  title: "Terms of Service - DataHire.ai",
  description:
    "Read the terms and conditions for using DataHire.ai — the AI hiring platform for resume parsing, job matching, and automated applications.",
};

export default function TermsAndConditionsPage() {
  return (
    <>
      <LegalPage legalDocument={TERMS_OF_SERVICE} badge="Legal" />
      <LineBar />
    </>
  );
}
