import type { LegalDocument } from "./types";

export const TERMS_OF_SERVICE: LegalDocument = {
  title: "Terms of Service",
  subtitle:
    "The rules and conditions for using DataHire.ai — our AI-powered hiring platform for technical talent.",
  lastUpdated: "August 3, 2026",
  sections: [
    {
      id: "acceptance",
      title: "1. Acceptance of Terms",
      paragraphs: [
        "These Terms of Service (\"Terms\") govern your access and use of the DataHire.ai website, applications, and related services (collectively, the \"Service\") operated by DataHire (\"we,\" \"us,\" or \"our\").",
        "By creating an account, subscribing to a plan, or using any part of the Service, you agree to these Terms and our Privacy Policy. If you do not agree, do not use the Service.",
        "If you use DataHire on behalf of a company or organization, you represent that you have authority to bind that entity to these Terms.",
      ],
    },
    {
      id: "description",
      title: "2. Description of Service",
      paragraphs: [
        "DataHire is an AI-powered hiring intelligence platform built for technical talent. The Service includes, among other features:",
      ],
      list: [
        "AI resume parsing that extracts skills, certifications, experience, and project history.",
        "Job match scoring based on technical skills, seniority level, role requirements, and industry alignment.",
        "Gap analysis and resume optimization recommendations.",
        "Auto Apply AI for automated job applications with optional review before submission.",
        "Employer tools for AI candidate ranking, resume screening automation, and applicant tracking.",
        "Pricing plans for job seekers and employers as described on our Pricing page.",
      ],
      paragraphsAfterList: [
        "We may add, modify, or remove features at any time. We will make reasonable efforts to notify users of material changes to core functionality.",
      ],
    },
    {
      id: "accounts",
      title: "3. Accounts and Registration",
      paragraphs: [
        "You must provide accurate, current, and complete information when creating an account. You are responsible for maintaining the confidentiality of your login credentials and for all activity under your account.",
        "You must notify us immediately if you suspect unauthorized access to your account. We are not liable for losses caused by unauthorized use of your credentials where you failed to protect them.",
        "We may suspend or terminate accounts that violate these Terms, provide false information, or pose a security risk.",
      ],
    },
    {
      id: "job-seekers",
      title: "4. Job Seeker Terms",
      paragraphs: [
        "When you upload a resume or profile to DataHire, you grant us a license to parse, analyze, store, and display your information to potential employers and to operate our AI matching and application features.",
        "You represent that all information in your resume and profile is truthful and that you have the right to share it. Misrepresenting qualifications, experience, or identity is prohibited and may result in account termination.",
        "If you enable Auto Apply AI, you authorize DataHire to submit applications on your behalf to roles that meet your configured criteria. You remain responsible for the accuracy of submitted materials. Where review mode is available, you should verify applications before they are sent.",
        "DataHire does not guarantee job offers, interviews, or employment outcomes. Match scores and recommendations are tools to improve your job search — not guarantees of hiring success.",
      ],
    },
    {
      id: "employers",
      title: "5. Employer Terms",
      paragraphs: [
        "Employers using DataHire agree to use candidate data solely for legitimate hiring and recruitment purposes, comply with applicable employment and anti-discrimination laws, and handle applicant information in accordance with our Privacy Policy.",
        "AI-generated match scores, rankings, and screening results are decision-support tools. Employers must not rely solely on automated outputs when making hiring decisions and must comply with laws governing automated employment decision tools where applicable.",
        "Employers are responsible for the accuracy of job postings, compensation information, and hiring criteria they provide. Misleading job listings or discriminatory hiring practices are prohibited.",
        "DataHire is not a party to any employment agreement between employers and candidates. We do not guarantee candidate quality, availability, or hire outcomes.",
      ],
    },
    {
      id: "payments",
      title: "6. Subscriptions and Payments",
      paragraphs: [
        "Certain features require a paid subscription. Current plan prices and features are listed on our Pricing page. Prices are subject to change with notice before your next billing cycle.",
        "Subscriptions renew automatically unless cancelled before the renewal date. You may cancel through your account settings or by contacting support.",
        "Refunds are handled on a case-by-case basis unless otherwise stated at purchase. Failed payments may result in suspension of paid features until resolved.",
        "All fees are exclusive of applicable taxes unless stated otherwise. You are responsible for any taxes associated with your subscription.",
      ],
    },
    {
      id: "prohibited",
      title: "7. Prohibited Conduct",
      paragraphs: [
        "You agree not to use the Service to:",
      ],
      list: [
        "Violate any applicable law, regulation, or third-party rights.",
        "Upload malware, spam, or content that is fraudulent, defamatory, or harassing.",
        "Scrape, crawl, or reverse engineer the platform or its AI systems without written permission.",
        "Create fake accounts, impersonate others, or misrepresent your affiliation.",
        "Circumvent access controls, rate limits, or security measures.",
        "Harvest candidate or employer data for unauthorized commercial use.",
        "Use the Service to build a competing product using our data or outputs.",
        "Submit discriminatory job requirements or engage in unlawful hiring practices.",
      ],
    },
    {
      id: "intellectual-property",
      title: "8. Intellectual Property",
      paragraphs: [
        "DataHire and its licensors own all rights to the Service, including software, AI models, branding, design, and documentation. These Terms do not grant you any ownership rights in the platform.",
        "You retain ownership of content you upload (such as resumes and job descriptions). By uploading content, you grant DataHire a worldwide, non-exclusive license to use, process, store, and display that content as necessary to operate and improve the Service.",
        "Feedback and suggestions you provide may be used by DataHire without obligation or compensation to you.",
      ],
    },
    {
      id: "ai-disclaimer",
      title: "9. AI and Automated Features Disclaimer",
      paragraphs: [
        "DataHire uses artificial intelligence to parse resumes, score matches, rank candidates, and generate recommendations. AI outputs may contain errors, omissions, or inaccuracies. You should verify important information before relying on it.",
        "We do not warrant that AI-generated scores, rankings, gap analyses, or application suggestions are complete, accurate, or suitable for any particular purpose. The Service is provided as a hiring assistance tool, not professional career counseling or legal advice.",
      ],
    },
    {
      id: "disclaimer",
      title: "10. Disclaimer of Warranties",
      paragraphs: [
        "THE SERVICE IS PROVIDED \"AS IS\" AND \"AS AVAILABLE\" WITHOUT WARRANTIES OF ANY KIND, WHETHER EXPRESS OR IMPLIED, INCLUDING WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, NON-INFRINGEMENT, OR ACCURACY OF AI OUTPUTS.",
        "We do not warrant that the Service will be uninterrupted, error-free, or free of harmful components. Some jurisdictions do not allow exclusion of implied warranties, so some of the above may not apply to you.",
      ],
    },
    {
      id: "liability",
      title: "11. Limitation of Liability",
      paragraphs: [
        "TO THE MAXIMUM EXTENT PERMITTED BY LAW, DATAHIRE AND ITS OFFICERS, DIRECTORS, EMPLOYEES, AND AGENTS WILL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, OR ANY LOSS OF PROFITS, DATA, GOODWILL, OR BUSINESS OPPORTUNITIES ARISING FROM YOUR USE OF THE SERVICE.",
        "Our total liability for any claim arising from these Terms or the Service will not exceed the amount you paid to DataHire in the twelve months preceding the claim, or one hundred US dollars (USD $100) if you have not paid us.",
      ],
    },
    {
      id: "indemnification",
      title: "12. Indemnification",
      paragraphs: [
        "You agree to indemnify and hold harmless DataHire from any claims, damages, losses, and expenses (including reasonable legal fees) arising from your use of the Service, your content, your violation of these Terms, or your violation of any third-party rights or applicable law.",
      ],
    },
    {
      id: "termination",
      title: "13. Termination",
      paragraphs: [
        "You may stop using the Service and delete your account at any time. We may suspend or terminate your access immediately if you violate these Terms, create risk for other users, or if required by law.",
        "Upon termination, your right to use the Service ends. Provisions that by nature should survive termination — including intellectual property, disclaimers, limitation of liability, and indemnification — will continue to apply.",
      ],
    },
    {
      id: "governing-law",
      title: "14. Governing Law and Disputes",
      paragraphs: [
        "These Terms are governed by the laws of the State of Delaware, United States, without regard to conflict of law principles.",
        "Any dispute arising from these Terms or the Service will be resolved through binding arbitration or in the courts of Delaware, except that either party may seek injunctive relief in any court of competent jurisdiction for intellectual property or unauthorized access violations.",
      ],
    },
    {
      id: "changes",
      title: "15. Changes to Terms",
      paragraphs: [
        "We may update these Terms from time to time. When we make material changes, we will provide notice through the Service or by email before the changes take effect. Continued use after the effective date constitutes acceptance of the revised Terms.",
      ],
    },
    {
      id: "contact",
      title: "16. Contact",
      paragraphs: [
        "For questions about these Terms, contact us through our Support page at datahire.ai/support or by emailing support@datahire.ai.",
      ],
    },
  ],
};
