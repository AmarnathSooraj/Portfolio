export type SkillGroup = {
  title: string;
  caption: string;
  items: string[];
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Programming Languages",
    caption: "The languages underneath",
    items: ["Java", "JavaScript", "SQL"],
  },
  {
    title: "Frontend",
    caption: "Interfaces that feel instant",
    items: ["React.js", "Next.js"],
  },
  {
    title: "Backend",
    caption: "Services behind the screen",
    items: ["Node.js", "Express.js"],
  },
  {
    title: "Mobile",
    caption: "One codebase, two platforms",
    items: ["React Native"],
  },
  {
    title: "Databases",
    caption: "Where the product remembers",
    items: ["MySQL", "MongoDB"],
  },
  {
    title: "Tools & Platforms",
    caption: "The daily toolkit",
    items: ["Git", "GitHub", "Firebase"],
  },
];

export const ACHIEVEMENT = {
  title: "2nd Position",
  body: "National-Level Hackathon conducted by Mulearn Devagiri College",
};

export const LANGUAGES = ["English", "Malayalam", "Hindi"];

export const TICKER = [
  "React",
  "Next.js",
  "Node.js",
  "React Native",
  "Express.js",
  "MongoDB",
  "MySQL",
  "Firebase",
  "Java",
  "JavaScript",
  "SQL",
  "Git",
  "GitHub",
  "ESP32",
  "Twilio",
];
