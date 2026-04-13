export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  technologies: string[];
  image?: string;
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
}

export const projects: Project[] = [
  {
    id: "isaithalammm",
    title: "Isaithalammm - Free Music Player Website",
    description: "Modern music streaming platform with Google OAuth authentication and user-friendly interface",
    longDescription:
      "Isaithalammm is a free, web-based music player featuring seamless Google Login authentication for secure user access. Built with modern web technologies, the platform provides an intuitive interface for browsing, searching, and streaming music. Users can create playlists, manage their library, and enjoy a responsive experience optimized for all devices. The application demonstrates full-stack development expertise with authentication integration and real-time music playback capabilities.",
    technologies: ["HTML", "CSS", "JavaScript", "Google OAuth", "Frontend"],
    liveUrl: "https://isaithalammm.vercel.app/",
    githubUrl: "https://github.com/rishikeshwaran/isaithalammm",
    featured: true,
  },
  {
    id: "water-ph-monitoring",
    title: "Real-Time Water pH Monitoring System",
    description: "IoT-based real-time water quality monitoring solution for industrial client requirements",
    longDescription:
      "A comprehensive real-time water pH level monitoring system developed for client specifications. The system continuously monitors water quality parameters and provides live data visualization with alerts for abnormal pH readings. Integrates IoT sensors with backend processing to deliver instantaneous metrics and historical trend analysis. Ideal for water treatment facilities, industrial plants, and quality control applications requiring precise pH level management and compliance reporting.",
    technologies: ["IoT", "Sensors", "Real-time Data", "Backend Processing", "Monitoring Dashboard", "Client Solution"],
    liveUrl: "https://snazzy-gingersnap-04ccf8.netlify.app/",
    githubUrl: "https://github.com/rishikeshwaran/water-ph-monitoring",
    featured: true,
  },
  {
    id: "drone-control-system",
    title: "Development of Drone Control System for Multiple Applications",
    description: "AI & ML-powered Quadcopter for real-time fire detection, crop disease detection, and autonomous weed control (Published in IEEE ICSCSA-2025)",
    longDescription:
      "An advanced autonomous drone control system (Quadcopter with Raspberry Pi 5) developed as B.E. final year capstone project at Sri Sai Ram Institute of Technology, Chennai (Project ID: SIT2026EEPJ801016 - Phase II, Third Review).\n\n🔴 FIRE EMERGENCY MODULE (Real-time AI Detection):\n• Real-time fire & smoke detection using YOLO v6 deep learning algorithms\n• Human presence detection for search & rescue operations\n• Thermal imaging for hotspot & hazard identification\n• RGB/IR dual camera integration for aerial surveillance\n• Automatic alert generation for rapid firefighter response\n• Addresses critical emergency issue: India's 20,000+ annual fire incidents with 20,000 deaths\n• Achieved 98.87% accuracy in fire detection models\n• Reduces firefighter risk through automated hazard assessment\n\n🌾 AGRICULTURE MODULE (CNN + YOLO v6):\n• Early crop disease detection using CNN (Convolutional Neural Networks)\n• Weed detection & classification using YOLO v6 in single flight\n• Machine learning-based image analysis for disease classification\n• Enables targeted, chemical-free weed control practices\n• Impact: Addresses 45% agricultural losses from weeds, 30% from insects, 20% from diseases\n• Real-time disease identification: Powdery mildew, leaf spots, crop health monitoring\n• Supports sustainable farming & precision agriculture with reduced chemical usage\n\n⚙️ HARDWARE ARCHITECTURE:\n• Main Controller: Raspberry Pi 5 (8GB RAM) with ML inference engine\n• Propulsion: 4x BLDC Motors (12V/30A, 2200KV)\n• Motor Control: 4x Electronic Speed Controllers (ESC) 12V/30A\n• Sensing: 5MP Raspberry Pi Camera, GPS Module, Thermal Imaging (optional)\n• Power: Li-Po Battery (12V, 2200mAh), Power Distribution Board (5V/12V BEC)\n• Flight Control: Integrated Flight Controller Board managing all ESCs\n• Propellers: 6\"x3\" High-efficiency propellers\n• Telemetry: Wireless Transmitter/Receiver for remote control & data\n\n📊 SIMULATION & CONTROL:\n• MATLAB-based drone dynamics modeling and simulation\n• Newton-Euler equations for 6-DOF UAV flight dynamics\n• PID controller implementation for roll, pitch, yaw, altitude stabilization\n• Validated stable state control under various operating conditions\n• 3D trajectory visualization showing drone autonomous flight\n• Performance data: Stable convergence in all flight axes\n\n🔬 RESEARCH PUBLICATION:\n• Paper Title: \"Transformations/Constraints of UAV with Dynamic Modelling\"\n• Published in: IEEE Xplore\n• Conference: 5th International Conference on Soft Computing for Security Applications (ICSCSA-2025)\n• Date: 04-08 August 2025\n• DOI: 10.1109/ICSCSA66339.2025.11170761\n• Batch Members: Arul Murugan NR (412422105004), Ashish Ragavendra NU (412422105005), Rishikeshwaran BR (412422105045)\n• Guide: Dr. L. Vijayaraja\n• Institution: Sri Sai Ram Institute of Technology, Chennai\n\n🎯 UN SUSTAINABLE DEVELOPMENT GOALS:\n• Primary (SDG 2 - Zero Hunger): SAP0204 - Sustainable Food Production & Resilient Agricultural Practices\n• Secondary (SDG 3 - Good Health): SAP030C - Emergency Response Support & Health Workforce\n• Tertiary (SDG 15 - Life on Land): SAP1508 - Prevent Invasive Species\n\n✅ EXPERIMENTAL RESULTS:\n• Fire Detection: 98.87% accuracy, 100% real-time detection in test scenarios\n• Human Detection: Successfully tracked multiple persons (up to 10)\n• Disease Classification: Identified powdery mildew, leaf spots, various crop diseases\n• Weed Identification: Multiple weed species correctly classified\n• Control Stability: Maintained stable hover within ±0.5m altitude\n• Processing Speed: Real-time inference at 30 FPS on Raspberry Pi 5\n• Flight Duration: 15-20 minutes continuous operation\n• Communication Range: 500m+ GPS-based autonomous navigation\n\n📈 REAL-WORLD APPLICATIONS:\n• Emergency Services: Rapid fire detection in urban buildings, forests\n• Precision Agriculture: Early disease intervention, targeted weed management\n• Search & Rescue: Aerial surveillance for disaster response\n• Smart Cities: Urban monitoring, infrastructure assessment\n• Defense: Border surveillance, reconnaissance missions\n• Environmental: Real-time hazard tracking & monitoring",
    technologies: [
      "Python",
      "YOLO v6",
      "CNN",
      "Machine Learning",
      "Computer Vision",
      "Raspberry Pi 5",
      "BLDC Motors",
      "Image Processing",
      "IoT Systems",
      "GPS",
      "MATLAB",
      "PID Control",
      "Real-time Processing",
      "Embedded Systems",
    ],
    featured: true,
  },
  {
    id: "smart-handbag-safety",
    title: "IoT Smart Handbag for Women's Safety",
    description: "IoT-based smart handbag with fingerprint sensor, heart rate monitoring, and emergency alerts",
    longDescription:
      "Designed and implemented an innovative IoT-based smart handbag featuring a fingerprint sensor for secure access, real-time heart rate monitoring using biometric sensors, and motion detection. The system automatically transmits live location via GPS and sends SOS alerts via GSM when emergency conditions are detected (elevated heart rate and rapid movement). Integrates GSM and GPS modules to notify family members and the nearest police station instantly.",
    technologies: [
      "IoT",
      "Arduino",
      "Fingerprint Sensor",
      "Heart Rate Sensor",
      "GPS/GSM",
      "Embedded Systems",
    ],
    featured: false,
  },
  {
    id: "course-registration-webpage",
    title: "Responsive Course Registration Webpage",
    description: "User-friendly course registration webpage with clean design and form validation",
    longDescription:
      "Designed a responsive course registration webpage using HTML and CSS with a focus on user experience and accessibility. Features clean layout design, intuitive form elements for easy navigation, and responsive design to ensure optimal viewing across all devices. Demonstrates proficiency in frontend technologies and attention to UI/UX best practices.",
    technologies: ["HTML", "CSS", "Responsive Design", "Frontend"],
    featured: false,
  },
];
