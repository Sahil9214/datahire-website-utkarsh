import type { Metadata } from "next";
import LineBar from "@/component/lineBar";
import LegalPage from "@/component/legal-page";
import { PRIVACY_POLICY } from "@/constants/legal/privacy-policy";

export const metadata: Metadata = {
  title: "Privacy Policy - DataHire.ai",
  description:
    "Learn how DataHire.ai collects, uses, and protects your personal information on our AI-powered hiring platform for technical talent.",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <LegalPage legalDocument={PRIVACY_POLICY} badge="Privacy" />
      <LineBar />
    </>
  );
}
