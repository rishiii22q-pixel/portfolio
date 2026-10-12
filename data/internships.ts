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
    role: "UI/UX & Analytics Dashboard Intern",
    duration: "Internship",
    description:
      "Designed and developed user interfaces and visual reporting workflows for internal applications. Created wireframes and prototypes in Figma and translated them into working web pages, mastering the information architecture required to present complex datasets clearly in dashboards and executive reports.",
    skills: ["Data Dashboard Design", "Information Architecture", "Figma", "Data Presentation", "UI/UX Workflow", "Responsive Design"],
    achievements: [
      "Designed intuitive reporting interfaces and metric layouts for internal operational systems",
      "Created structured wireframes and Figma prototypes translating complex workflows into readable visual displays",
      "Honed data storytelling skills to enable non-technical stakeholders to interpret key metrics at a glance",
    ],
  },
  {
    id: "nlc-neyveli",
    company: "NLC India Limited, Neyveli",
    role: "Industrial Operational Telemetry & Data Monitoring Intern",
    duration: "Internship",
    description:
      "Studied how large-scale power production operates on continuous telemetry, including reservoir water-level management, turbine generator performance, and grid synchronization. Gained hands-on exposure to streaming process parameters, threshold alarms, and industrial operational data analysis.",
    skills: [
      "Operational Data Analysis",
      "Real-Time Monitoring",
      "Sensor Telemetry",
      "Process Parameter Tracking",
      "Industrial Systems",
      "Anomaly Detection",
    ],
    achievements: [
      "Analyzed continuous telemetry and operational parameters in thermal power plant and water management systems",
      "Observed generator working principles and real-time monitoring sensors tied to the power grid",
      "Gained deep intuition for time-series operational data pipelines and industrial monitoring benchmarks",
    ],
  },
  {
    id: "kms-electricals",
    company: "KMS Electricals",
    role: "Engineering Systems & Data Validation Intern",
    duration: "Internship",
    description:
      "Coordinated project execution adhering to engineering compliance standards and system diagnostics. Cultivated systematic troubleshooting methodology and attention to detail that directly translates to data validation, sensor calibration, and code debugging.",
    skills: [
      "System Diagnostics",
      "Data Validation",
      "Engineering Standards",
      "Troubleshooting Rigor",
      "Quality Assurance",
    ],
    achievements: [
      "Executed system diagnostic checks ensuring hardware compliance with engineering standards",
      "Cultivated attention to detail and fault-isolation skills applied to software debugging and data cleansing",
      "Coordinated cross-functional tasks with precise operational documentation and logging",
    ],
  },
];
