export interface FAQItem {
  question: string;
  answer: string;
}

export const HOME_FAQ_ITEMS: FAQItem[] = [
  {
    question: "What is DataHire and how is it different?",
    answer: "DataHire is an AI-powered hiring platform that uses resume intelligence and domain-specific match scoring — not keyword search — to connect technical professionals with the right roles faster.",
  },
  {
    question: "What is a Match Score?",
    answer: "A Match Score is a percentage rating calculated by our AI that measures how closely a candidate's skills, experience, and domain expertise align with a specific job description. This helps prioritize candidates who are the best fit, saving hours of manual filtering.",
  },
  {
    question: "What industries does DataHire specialise in?",
    answer: "While DataHire excels at technical and software engineering roles, it is widely used across data science, product management, design, and operations. Our AI adapts to various domains to evaluate candidate fit accurately.",
  },
  {
    question: "Who can use DataHire?",
    answer: "DataHire is designed for both job seekers looking for relevant technical roles and employers (recruiters, hiring managers, and teams) looking to source and hire top talent efficiently.",
  },
  {
    question: "Is my data secure?",
    answer: "Yes, data security is our top priority. We use industry-standard encryption protocols (SSL/TLS for data in transit and AES-256 for data at rest) to ensure that all candidate resumes, profiles, and employer information are safe and secure.",
  },
];
