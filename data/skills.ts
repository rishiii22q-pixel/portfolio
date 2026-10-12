export interface SkillItem {
  name: string;
  level: number;
  color?: string;
  category: string;
  icon?: string;
}

export interface SkillCategory {
  title: string;
  icon: string;
  description: string;
  skills: SkillItem[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: "Data Analysis & Science",
    icon: "📊",
    description: "Data extraction, statistical modeling, exploratory analysis & visualization",
    skills: [
      { name: "Python", level: 92, color: "from-blue-400 to-indigo-500", category: "Data Analysis" },
      { name: "SQL (Queries & Schema)", level: 88, color: "from-cyan-400 to-blue-600", category: "Data Analysis" },
      { name: "Pandas & NumPy", level: 90, color: "from-amber-400 to-orange-500", category: "Data Analysis" },
      { name: "Data Visualization & EDA", level: 86, color: "from-emerald-400 to-teal-500", category: "Data Analysis" },
      { name: "Statistical Modeling", level: 82, color: "from-violet-400 to-purple-600", category: "Data Analysis" },
    ],
  },
  {
    title: "Machine Learning & AI",
    icon: "🧠",
    description: "Predictive analytics, deep learning architectures & training pipelines",
    skills: [
      { name: "Machine Learning (Scikit-Learn)", level: 88, color: "from-purple-400 to-pink-500", category: "ML & AI" },
      { name: "Deep Learning & Neural Networks", level: 85, color: "from-pink-500 to-rose-600", category: "ML & AI" },
      { name: "Model Evaluation & Metrics", level: 85, color: "from-indigo-400 to-blue-500", category: "ML & AI" },
      { name: "CNN Architectures", level: 86, color: "from-fuchsia-400 to-purple-600", category: "ML & AI" },
      { name: "Edge AI & Optimization", level: 84, color: "from-emerald-400 to-cyan-500", category: "ML & AI" },
    ],
  },
  {
    title: "Computer Vision",
    icon: "👁️",
    description: "Real-time object detection, image classification & edge inference",
    skills: [
      { name: "YOLO11 / YOLO v6", level: 92, color: "from-amber-500 to-red-500", category: "Computer Vision" },
      { name: "OpenCV", level: 88, color: "from-blue-500 to-teal-400", category: "Computer Vision" },
      { name: "Object Detection & Tracking", level: 90, color: "from-red-400 to-pink-600", category: "Computer Vision" },
      { name: "Image Preprocessing & Augmentation", level: 85, color: "from-teal-400 to-emerald-500", category: "Computer Vision" },
      { name: "Real-time Video Analytics", level: 87, color: "from-orange-400 to-amber-600", category: "Computer Vision" },
    ],
  },
  {
    title: "Autonomous Systems & IoT",
    icon: "🛸",
    description: "UAV flight dynamics, embedded edge computing & sensor integration",
    skills: [
      { name: "Drone/UAV Control Systems", level: 90, color: "from-indigo-400 to-violet-600", category: "Autonomous & IoT" },
      { name: "MATLAB & PID Controller", level: 86, color: "from-rose-400 to-red-600", category: "Autonomous & IoT" },
      { name: "Raspberry Pi & Edge Devices", level: 88, color: "from-emerald-400 to-teal-600", category: "Autonomous & IoT" },
      { name: "IoT Sensors & Telemetry", level: 85, color: "from-sky-400 to-blue-600", category: "Autonomous & IoT" },
      { name: "Dynamic Flight Modeling (6-DOF)", level: 84, color: "from-purple-400 to-indigo-600", category: "Autonomous & IoT" },
    ],
  },
  {
    title: "Software Engineering & Tools",
    icon: "💻",
    description: "Full-stack development, API integrations & developer tooling",
    skills: [
      { name: "JavaScript & TypeScript", level: 84, color: "from-yellow-400 to-amber-500", category: "Engineering" },
      { name: "React & Next.js", level: 80, color: "from-cyan-400 to-blue-500", category: "Engineering" },
      { name: "REST APIs & Backend Logic", level: 82, color: "from-violet-400 to-purple-600", category: "Engineering" },
      { name: "Git & Version Control", level: 88, color: "from-orange-400 to-red-500", category: "Engineering" },
      { name: "HTML5, CSS3 & Responsive UI", level: 90, color: "from-teal-400 to-cyan-500", category: "Engineering" },
    ],
  },
];
