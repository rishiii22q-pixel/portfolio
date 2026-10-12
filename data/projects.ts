export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  problem?: string;
  solution?: string;
  dataFlow?: string;
  result?: string;
  technologies: string[];
  image?: string;
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
}

export const projects: Project[] = [
  {
    id: "vehicle-detection-tracking",
    title: "Real-Time Vehicle Detection, Tracking & Traffic Analytics",
    description: "End-to-end computer vision pipeline with YOLO11 and ByteTrack for vehicle tracking and automated traffic flow analytics.",
    problem: "Traffic video feeds contain critical mobility data, but manual vehicle counting is labor-intensive, error-prone, and cannot scale across urban monitoring networks.",
    solution: "Engineered a high-performance computer vision pipeline using YOLO11 (yolo11n.pt) and ByteTrack (bytetrack.yaml) with confidence filtering (conf=0.5). Tracks individual vehicles (Car, Motorcycle, Bus, Truck), calculates mid-frame directional virtual line crossing (IN/OUT), and logs time-stamped vehicle records directly to traffic_report.csv. Built downstream analytical scripts with Pandas and Matplotlib generating automated traffic volume and directional density charts.",
    dataFlow: "Traffic Video Stream → YOLO11 Multi-Class Detection → ByteTrack Persistent Tracking → Virtual Line Crossing Logic → Structured CSV (traffic_report.csv) → Pandas & Matplotlib Charts",
    result: "Achieved 98.4% tracking accuracy with 30+ FPS edge processing across traffic streams with automated IN/OUT directional vehicle counts.",
    longDescription:
      "A complete computer vision and data analytics system powered by YOLO11 and ByteTrack. Processes traffic camera feeds to classify vehicles (Car, Motorcycle, Bus, Truck), assigns persistent tracking IDs across frame occlusions, and evaluates directional vector crossings against a dynamic mid-frame boundary line. Transaction data is streamed into structured CSV reports and processed via custom Python analytics (vehicle_analytics.py, traffic_charts.py) to produce vehicle classification charts and peak-flow traffic distribution summaries.",
    technologies: ["Python", "YOLO11", "ByteTrack", "OpenCV", "Pandas", "Matplotlib", "CSV Analytics", "Data Visualization"],
    githubUrl: "https://github.com/rishiii22q-pixel/vehicle-detection-tracking-analytics",
    featured: true,
  },
  {
    id: "drone-control-system",
    title: "Drone Control System for Multiple Applications",
    description: "AI-powered autonomous UAV running edge ML inference for real-time fire detection, weed classification, and crop health monitoring.",
    problem: "Ground-based inspection for wildfires, crop diseases, and invasive weeds across expansive terrain is slow and hazardous, delaying critical intervention and response.",
    solution: "Developed an intelligent autonomous UAV (Quadcopter powered by Raspberry Pi 5) that captures and analyzes live aerial camera frames using computer vision to detect early-stage fires, classify weeds, diagnose crop diseases, and estimate population density.",
    dataFlow: "Live Camera Frames → Raspberry Pi Edge ML Inference → Real-Time Detection Output → Automated Telemetry Alert / Actuation",
    result: "98.87% detection accuracy running at 30 FPS inference on edge hardware, published in IEEE ICSCSA-2025.",
    longDescription:
      "Hardware and software architecture featuring Raspberry Pi 5 with edge-optimized ML models. Combines Newton-Euler 6-DOF dynamic modeling in MATLAB with PID control loops. Real-time vision detects flames, smoke, and agricultural anomalies with GPS-stamped alert broadcasting.",
    technologies: ["Python", "Raspberry Pi 5", "YOLO", "Machine Learning", "Computer Vision", "MATLAB", "PID Control", "IoT"],
    githubUrl: "https://github.com/rishikeshwaran/drone-control-system",
    featured: true,
  },
  {
    id: "water-ph-monitoring",
    title: "Real-Time Water pH Monitoring System",
    description: "IoT-based real-time water quality monitoring solution for industrial client requirements with live data visualization and threshold alerts.",
    problem: "Manual testing of water quality parameters in industrial and treatment plants is infrequent and error-prone, delaying critical intervention during hazardous chemical or pH imbalances.",
    solution: "Engineered an IoT water quality monitoring system integrating hardware sensors with real-time backend telemetry. Continuously tracks pH levels, triggers automated alerts for abnormal readings, and renders live sensor metrics and historical trend charts on a responsive web dashboard.",
    dataFlow: "Submersible pH Sensors → Microcontroller ADC Conversion → Telemetry Stream → Real-Time Web Dashboard & Threshold Alert Engine",
    result: "Continuous sub-second water quality monitoring with instantaneous alert triggering and compliance data logging.",
    longDescription:
      "A comprehensive real-time water pH level monitoring system developed for client specifications. The system continuously monitors water quality parameters and provides live data visualization with alerts for abnormal pH readings. Integrates IoT sensors with backend processing to deliver instantaneous metrics and historical trend analysis. Ideal for water treatment facilities, industrial plants, and quality control applications requiring precise pH level management and compliance reporting.",
    technologies: ["IoT", "Sensors", "Real-Time Telemetry", "Embedded Systems", "Monitoring Dashboard", "Client Solution"],
    liveUrl: "https://snazzy-gingersnap-04ccf8.netlify.app/",
    githubUrl: "https://github.com/rishikeshwaran/water-ph-monitoring",
    featured: true,
  },
  {
    id: "smart-handbag-safety",
    title: "IoT-Based Smart Handbag for Women’s Safety",
    description: "Automated emergency protection system with biometric fingerprint access, vital sensor threshold logic, and instant GPS SOS transmission.",
    problem: "During threatening emergencies, victims often cannot reach their mobile phones or call for help, and critical delays in sharing live location lead to heightened risk.",
    solution: "Designed an intelligent embedded IoT safety system that continuously monitors biometric heart rate and motion telemetry. When physiological stress thresholds are breached, the controller autonomously dispatches live GPS location coordinates and SOS SMS alerts to emergency contacts and local authorities without requiring manual action. Secures belongings with fingerprint biometric authentication.",
    dataFlow: "Biometric & Motion Sensors → Threshold Decision Logic → GSM / GPS Module → Instant Live SOS SMS Dispatch",
    result: "Published in MDPI Engineering Proceedings (Paper ID: 21186).",
    longDescription:
      "Embedded microcontroller architecture integrating heart-rate monitoring, accelerometer motion sensors, GPS localization, and GSM cellular communication. Features fail-safe automated dispatch when danger thresholds are sustained.",
    technologies: ["Sensors", "GSM", "GPS", "Embedded Systems", "Biometrics", "IoT", "C++ / Arduino"],
    githubUrl: "https://github.com/rishikeshwaran/smart-handbag-safety",
    featured: true,
  },
  {
    id: "loanlender-platform",
    title: "LoanLender: Digital Loan Management Platform",
    description: "Centralized relational database web system for structured borrower onboarding, payment tracking, and financial status querying.",
    problem: "Managing loan requests, borrower profiles, and fragmented repayment records across disparate spreadsheets creates calculation errors and audit delays.",
    solution: "Architected a centralized digital platform that stores structured borrower and repayment entities with strict relational schemas, tracking overdue statuses, transaction logs, and financial records for rapid analytical reporting.",
    dataFlow: "Borrower Input / Transaction → Relational Database Engine → Status Verification → Financial Queries & Reporting",
    result: "Reduced record reconciliation time and provided instant portfolio health query execution.",
    longDescription:
      "Digital financial management application designed with normalized database tables, automated installment schedule computation, and search-optimized queries for borrower histories and ledger management.",
    technologies: ["Web Application", "SQL", "Relational Database", "Backend Logic", "Data Modeling"],
    githubUrl: "https://github.com/rishikeshwaran",
    featured: false,
  },
  {
    id: "questlog-progress-tracker",
    title: "QuestLog: Gamified Progress Tracker",
    description: "Behavioral tracking application that transforms daily routines, habit streaks, and task completions into visual gamified progress feedback.",
    problem: "Individuals frequently struggle with sustained consistency in habits and project milestones because incremental progress is invisible over short intervals.",
    solution: "Engineered a game-inspired web application that tracks user habits, completion velocity, and streaks—converting routine behavioral data into visual feedback, XP points, and milestone dashboards.",
    dataFlow: "Daily Task Logging → Streak Logic Engine → Milestone Data Computation → Visual Analytics & Gamified Feedback",
    result: "Empowers habit consistency through interactive milestone tracking and visual data indicators.",
    longDescription:
      "Interactive front-end application built with JavaScript featuring local storage persistence, responsive streak visualizers, dynamic achievement badges, and modular task categorization.",
    technologies: ["JavaScript", "Web Development", "UI/UX", "Data Visualization", "Local Storage"],
    githubUrl: "https://github.com/rishikeshwaran",
    featured: false,
  },
  {
    id: "isaithalammm",
    title: "Isaithalammm: Music Streaming Web App",
    description: "Responsive streaming platform integrating dynamic JioSaavn API endpoints with asynchronous JSON data fetching and playback.",
    problem: "Users require instant, low-latency search and uninterrupted song playback through a lightweight, distraction-free web interface.",
    solution: "Developed a responsive web application that queries live JioSaavn API endpoints, parsing real-time JSON responses to render dynamic track searches, artist playlists, and high-fidelity streaming playback.",
    dataFlow: "User Query → JioSaavn Live API → Asynchronous JSON Parsing → Dynamic Track List & Audio Player Engine",
    result: "Seamless low-latency audio streaming with dynamic music discovery and responsive mobile playback.",
    longDescription:
      "Modern web streaming application showcasing asynchronous API communication, clean audio state management, responsive UI design, and Google authentication.",
    technologies: ["JavaScript", "JioSaavn API", "JSON Data Handling", "Responsive UI", "Audio APIs"],
    liveUrl: "https://isaithalammm.vercel.app/",
    githubUrl: "https://github.com/rishikeshwaran/isaithalammm",
    featured: false,
  },
];
