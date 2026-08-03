import type { LegalDocument } from "./types";

export const PRIVACY_POLICY: LegalDocument = {
  title: "Privacy Policy",
  subtitle:
    "How DataHire.ai collects, uses, and protects your information when you use our AI-powered hiring platform.",
  lastUpdated: "August 3, 2026",
  sections: [
    {
      id: "introduction",
      title: "1. Introduction",
      paragraphs: [
        "DataHire.ai (\"DataHire,\" \"we,\" \"us,\" or \"our\") operates an AI-powered hiring intelligence platform that connects technical professionals with employers through resume parsing, skill intelligence, job match scoring, and automated application tools.",
        "This Privacy Policy explains what personal information we collect, how we use it, who we share it with, and the choices you have. By creating an account, uploading a resume, posting a job, or otherwise using our services, you agree to the practices described here.",
      ],
    },
    {
      id: "information-we-collect",
      title: "2. Information We Collect",
      paragraphs: [
        "We collect information you provide directly and information generated when you use our platform.",
      ],
      list: [
        "Account information: name, email address, password, and account preferences.",
        "Job seeker data: resumes, cover letters, work history, skills, certifications, education, portfolio links, job preferences, and application history.",
        "Employer data: company name, job descriptions, hiring criteria, team member details, and applicant review activity.",
        "Payment information: billing details processed by our third-party payment provider. We do not store full credit card numbers on our servers.",
        "Communications: messages sent through our support form, email correspondence, and feedback you submit.",
        "Usage data: pages viewed, features used (such as resume parsing, gap analysis, or auto-apply), match scores generated, and interaction with job listings.",
        "Device and technical data: IP address, browser type, operating system, device identifiers, and cookies or similar technologies.",
      ],
    },
    {
      id: "how-we-use",
      title: "3. How We Use Your Information",
      paragraphs: [
        "We use collected information to operate, improve, and personalize the DataHire platform.",
      ],
      list: [
        "Parse and analyze resumes using AI to extract skills, experience, and qualifications.",
        "Calculate job match scores based on technical skills, seniority, role requirements, and industry alignment.",
        "Provide gap analysis, resume optimization suggestions, and ATS-friendly formatting recommendations.",
        "Submit job applications on your behalf when you enable Auto Apply AI, and track application status.",
        "Rank and screen candidates for employers using our AI applicant tracking and candidate ranking tools.",
        "Process subscriptions and payments for job seeker and employer plans.",
        "Send service-related notifications, product updates, and support responses.",
        "Monitor platform security, prevent fraud, and enforce our Terms of Service.",
        "Analyze aggregated usage patterns to improve our AI models and product features.",
      ],
    },
    {
      id: "ai-processing",
      title: "4. AI Processing and Automated Decisions",
      paragraphs: [
        "DataHire uses artificial intelligence and machine learning to process resumes, score job matches, rank candidates, and generate hiring insights. These systems analyze the content you provide against job requirements and platform data.",
        "Match scores and AI-generated recommendations are intended to assist decision-making — they do not replace human judgment. Employers remain responsible for final hiring decisions. Job seekers should review auto-submitted applications before they are sent when review mode is enabled.",
        "We may use your data to train and improve our models. Where required by law, we will obtain your consent before using personal data for model training beyond providing the service to you.",
      ],
    },
    {
      id: "sharing",
      title: "5. How We Share Information",
      paragraphs: [
        "We do not sell your personal information. We share data only as described below.",
      ],
      list: [
        "With employers: when you apply to a role or your profile is matched, relevant resume and profile information is shared with the hiring organization.",
        "With job seekers: when employers post roles, job descriptions and company information are visible to matched candidates.",
        "Service providers: cloud hosting, payment processing, email delivery, analytics, and customer support tools that process data on our behalf under contractual obligations.",
        "Legal requirements: when required by law, regulation, legal process, or to protect the rights, safety, and security of DataHire, our users, or others.",
        "Business transfers: in connection with a merger, acquisition, or sale of assets, subject to the acquiring entity honoring this Privacy Policy.",
      ],
    },
    {
      id: "cookies",
      title: "6. Cookies and Tracking Technologies",
      paragraphs: [
        "We use cookies, session tokens, and similar technologies to keep you signed in, remember preferences, measure platform performance, and understand how users interact with our features.",
        "You can control cookies through your browser settings. Disabling cookies may limit certain functionality, such as staying logged in or saving resume drafts.",
      ],
    },
    {
      id: "data-retention",
      title: "7. Data Retention",
      paragraphs: [
        "We retain your account and profile data for as long as your account is active or as needed to provide our services. If you delete your account, we will delete or anonymize your personal data within 90 days, except where retention is required for legal, tax, audit, or security purposes.",
        "Application records and employer hiring logs may be retained longer where necessary to resolve disputes, comply with employment regulations, or maintain audit trails.",
      ],
    },
    {
      id: "security",
      title: "8. Data Security",
      paragraphs: [
        "We implement industry-standard security measures to protect your information, including SSL/TLS encryption for data in transit and AES-256 encryption for data at rest.",
        "Access to personal data is restricted to authorized personnel and systems. We conduct regular security reviews and monitor for unauthorized access.",
        "No method of transmission or storage is completely secure. If you believe your account has been compromised, contact us immediately through our support page.",
      ],
    },
    {
      id: "your-rights",
      title: "9. Your Rights and Choices",
      paragraphs: [
        "Depending on your location, you may have rights regarding your personal data.",
      ],
      list: [
        "Access and update your profile, resume, and account settings at any time through your dashboard.",
        "Request a copy of the personal data we hold about you.",
        "Request correction of inaccurate information.",
        "Request deletion of your account and associated personal data.",
        "Opt out of marketing emails using the unsubscribe link in any promotional message.",
        "Disable Auto Apply AI or revoke application permissions at any time.",
        "Where applicable under GDPR or similar laws, object to processing, restrict processing, or lodge a complaint with your local data protection authority.",
      ],
    },
    {
      id: "children",
      title: "10. Children's Privacy",
      paragraphs: [
        "DataHire is not intended for individuals under 16 years of age. We do not knowingly collect personal information from children. If we learn that we have collected data from a child without parental consent, we will delete it promptly.",
      ],
    },
    {
      id: "international",
      title: "11. International Data Transfers",
      paragraphs: [
        "DataHire operates globally and may process and store your information in the United States and other countries where we or our service providers maintain facilities. These countries may have data protection laws different from those in your jurisdiction.",
        "When we transfer data internationally, we use appropriate safeguards such as standard contractual clauses or equivalent mechanisms as required by applicable law.",
      ],
    },
    {
      id: "changes",
      title: "12. Changes to This Policy",
      paragraphs: [
        "We may update this Privacy Policy from time to time. When we make material changes, we will notify you by email or through a prominent notice on the platform before the changes take effect. Your continued use of DataHire after the effective date constitutes acceptance of the updated policy.",
      ],
    },
    {
      id: "contact",
      title: "13. Contact Us",
      paragraphs: [
        "If you have questions about this Privacy Policy or wish to exercise your data rights, contact us through our Support page at datahire.ai/support or by emailing support@datahire.ai.",
      ],
    },
  ],
};
