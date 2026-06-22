export interface TabItem {
  id: string;
  label: string;
  tags: string[];
  title: string;
  description: string;
  buttonText: string;
}

export const TABS: TabItem[] = [
  {
    id: "parsing",
    label: "AI Resume Parsing",
    tags: ["Optimize Skills", "ATS Friendly", "AI Matching"],
    title: "AI Resume Parsing",
    description: "Upload once. Our AI resume Optimizer tool extracts skills, certifications, experience, and project history automatically, turning your resume into an ATS-friendly resume builder output ready for any application.",
    buttonText: "Optimize Your Resume",
  },
  {
    id: "matching",
    label: "AI Match Engine",
    tags: ["Match Score", "Experience", "Matching"],
    title: "AI Match Engine",
    description: "Every job is scored against technical skills, seniority level, role requirements, and industry alignment — so you always know what an AI match score for jobs actually means before you apply.",
    buttonText: "Optimize Your Resume",
  },
  {
    id: "gap",
    label: "Gap Analysis",
    tags: ["Resume Tips", "Matching Skills", "Keywords Suggestions"],
    title: "Gap Analysis",
    description: "Instantly discover missing skills, missing keywords, and exactly what is preventing interviews.",
    buttonText: "Optimize Your Resume",
  },
  {
    id: "apply",
    label: "Auto Apply AI",
    tags: ["Auto Apply", "Smart Submission", "Tracking Pipeline"],
    title: "Auto Apply AI",
    description: "Submit applications automatically with tailored resumes. Track every stage in real-time and review submissions before they go out.",
    buttonText: "Optimize Your Resume",
  },
];

export const AUTOPLAY_DURATION = 6000; // 6 seconds per tab
export const INTERVAL_SPEED = 50; // Update progress bar every 50ms
