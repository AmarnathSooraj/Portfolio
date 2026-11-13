export type Project = {
  index: string;
  title: string;
  category: string;
  year: string;
  summary: string;
  stack: string[];
};

export const PROJECTS: Project[] = [
  {
    index: "01",
    title: "Smart Public Toilet Monitoring",
    category: "IoT + AI",
    year: "2026",
    summary: "ESP32 sensors, cleanliness scoring, predictive maintenance.",
    stack: ["ESP32", "IoT", "AI", "React", "Node.js"],
  },
  {
    index: "02",
    title: "Blood Donation Website",
    category: "Web App",
    year: "2025",
    summary: "Donor registration, requests and matching in one workflow.",
    stack: ["React", "Node.js", "MySQL"],
  },
  {
    index: "03",
    title: "Tourist Guide Web App",
    category: "Web App",
    year: "2025",
    summary: "Destination discovery, details and trip planning.",
    stack: ["React", "Node.js", "MongoDB"],
  },
  {
    index: "04",
    title: "AI-Based IVR Voice Bot",
    category: "Voice + AI",
    year: "2025",
    summary: "Voice-driven admission enquiries via Twilio and Firebase.",
    stack: ["Node.js", "Firebase", "Twilio"],
  },
];
