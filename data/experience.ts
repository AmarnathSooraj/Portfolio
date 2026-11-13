export type Role = {
  role: string;
  company: string;
  period: string;
  highlights: string[];
};

export const EXPERIENCE: Role[] = [
  {
    role: "Freelance Web Developer",
    company: "MadeWebs",
    period: "Present",
    highlights: [
      "Architected end-to-end client web applications from design to deployment",
      "Translated business workflows into responsive web interfaces",
    ],
  },
  {
    role: "Tech Intern",
    company: "Sturiora",
    period: "Jun - Sept 2026",
    highlights: [
      "Developed cross-platform React Native screens for Android and iOS",
      "Connected mobile interfaces with backend REST APIs",
    ],
  },
  {
    role: "Web Developer",
    company: "Grohub",
    period: "May - Oct 2025",
    highlights: [
      "Developed production-ready features for client-facing React applications",
      "Refactored monolithic legacy code into reusable UI components",
    ],
  },
];

export const EDUCATION = [
  {
    degree: "Bachelor of Technology in Computer Science",
    school: "College of Engineering Vadakara, KTU",
    period: "Sept 2023 - Present",
  },
  {
    degree: "Higher Secondary Education",
    school: "GMBVHS Kunnamkulam",
    period: "Aug 2021 - March 2023",
  },
];
