export interface Internship {
  id: string;
  company: string;
  role: string;
  duration: string;
  description: string;
  skills: string[];
  achievements: string[];
}

export const internships: Internship[] = [
  {
    id: "nsic-internship",
    company: "National Small Industries Corporation Ltd. (NSIC)",
    role: "UI/UX Design Intern",
    duration: "Internship",
    description:
      "Designed and developed intuitive user interfaces for internal applications. Collaborated with the design team on wireframes and prototypes, enhancing practical skills in UI/UX workflow.",
    skills: ["UI Design", "UX Design", "Wireframing", "Prototyping", "HTML", "CSS"],
    achievements: [
      "Designed intuitive user interfaces ensuring user-friendly navigation",
      "Enhanced visual appeal of internal applications",
      "Built wireframes and prototypes with design team",
    ],
  },
  {
    id: "nlc-neyveli",
    company: "NLC – NEYVELI",
    role: "Industrial Engineering Intern",
    duration: "Internship",
    description:
      "Learned about water level management in power production, observed generator working principles and their integration into the power grid. Visited mines and understood lignite extraction and transportation processes.",
    skills: [
      "Power Generation",
      "Industrial Systems",
      "Water Management",
      "Technical Analysis",
    ],
    achievements: [
      "Understood water level management's critical role in power production",
      "Learned generator working principles and power grid integration",
      "Visited mines and studied lignite extraction processes",
    ],
  },
  {
    id: "kms-electricals",
    company: "KMS ELECTRICALS",
    role: "Electrical Engineering Intern",
    duration: "Internship",
    description:
      "Coordinated project tasks ensuring adherence to engineering standards and regulations. Gained hands-on experience in motor winding, generation processes, and electrical system assembly.",
    skills: [
      "Motor Winding",
      "Electrical Assembly",
      "Engineering Standards",
      "Project Coordination",
    ],
    achievements: [
      "Coordinated project tasks with adherence to engineering standards",
      "Developed practical skills in electrical motor assembly and maintenance",
      "Gained hands-on experience in motor winding and generation processes",
    ],
  },
];
