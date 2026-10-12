export interface Publication {
  id: string;
  title: string;
  conference: string;
  date: string;
  authors: string[];
  paperId?: string;
  doi?: string;
  doiUrl?: string;
  abstract: string;
  tags: string[];
}

export const publications: Publication[] = [
  {
    id: "mdpi-smart-handbag",
    title: "Automated Smart Handbag with Enhanced Women’s Safety Using Cutting-Edge Technology",
    conference: "Engineering Proceedings (MDPI) — Special Issue on Smart IoT & Wearable Security",
    date: "2024 – 2025",
    paperId: "Paper ID: 21186",
    authors: [
      "Rishikeshwaran BR",
      "Dr. L. Vijayaraja",
      "Research Team",
    ],
    doi: "MDPI Engineering Proceedings · Paper ID: 21186",
    doiUrl: "https://www.mdpi.com/journal/engproc",
    abstract:
      "An IoT-based automated safety system combining biometric fingerprint authentication, continuous heart-rate and motion sensing, and GSM/GPS tracking. The architecture detects distress conditions automatically when vital thresholds are breached, dispatching instantaneous live GPS coordinates and emergency SOS notifications to family and law enforcement without requiring manual intervention from the user.",
    tags: ["MDPI", "IoT", "Sensors", "GSM/GPS", "Embedded Systems", "Women's Safety"],
  },
  {
    id: "ieee-icscsa-2025",
    title: "Transformations/Constraints of UAV with Dynamic Modelling",
    conference: "5th International Conference on Soft Computing for Security Applications (ICSCSA-2025) — IEEE Xplore",
    date: "04–08 August 2025",
    authors: [
      "Arul Murugan NR",
      "Ashish Ragavendra NU",
      "Rishikeshwaran BR",
    ],
    doi: "10.1109/ICSCSA66339.2025.11170761",
    doiUrl: "https://doi.org/10.1109/ICSCSA66339.2025.11170761",
    abstract:
      "Dynamic modelling and control constraints of a Quadcopter UAV using Newton-Euler equations for 6-DOF flight dynamics. Covers MATLAB simulation, PID controller design for flight stabilization, and validation supporting AI-powered autonomous drone systems in fire detection, weed identification, and precision agriculture.",
    tags: ["IEEE", "UAV", "Dynamic Modelling", "PID Control", "MATLAB", "Autonomous Systems"],
  },
];
