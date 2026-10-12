"use client";

import { motion } from "framer-motion";
import { GlassButton, PageWrapper } from "@/components/ui";

export default function ResumePage() {
  const education = [
    {
      degree: "Bachelor of Engineering (B.E.) in Electrical & Electronics Engineering",
      institution: "Sri Sai Ram Institute of Technology, Chennai",
      duration: "2022 – 2026",
      details: [
        "Final year capstone: AI-powered Autonomous Drone Control System with Edge Vision",
        "Published 2 peer-reviewed research papers (MDPI Engineering Proceedings & IEEE ICSCSA-2025)",
        "Focus Areas: Data Analysis, Machine Learning, Computer Vision, Embedded & Autonomous Systems",
      ],
    },
  ];

  const internships = [
    {
      role: "UI/UX & Dashboard Design Intern",
      organization: "National Small Industries Corporation Ltd. (NSIC)",
      duration: "Internship",
      details: [
        "Designed and developed user interfaces for internal applications, creating wireframes and prototypes in Figma and translating them into working web pages.",
        "Mastered clear information architecture and visual hierarchy—the exact discipline required for building analytical dashboards and reports that non-technical stakeholders can interpret at a glance.",
      ],
    },
    {
      role: "Industrial Operational Telemetry Intern",
      organization: "NLC India Limited, Neyveli",
      duration: "Internship",
      details: [
        "Studied how large-scale thermal power plants run on continuous operational telemetry, focusing on water-level management, turbine generator performance, and power-grid synchronization.",
        "Acquired practical intuition for streaming operational parameters, anomaly detection, and real-time process monitoring—directly mirroring industrial ML pipelines and time-series analytics.",
      ],
    },
    {
      role: "Electrical Engineering Intern",
      organization: "KMS Electricals",
      duration: "Internship",
      details: [
        "Coordinated project execution adhering to engineering standards and system diagnostics.",
        "Cultivated rigorous hardware troubleshooting skills and attention to detail applied to data validation and code debugging.",
      ],
    },
  ];

  const projects = [
    {
      title: "Real-Time Vehicle Detection, Tracking & Traffic Analytics",
      tech: "Python · YOLO11 · ByteTrack · OpenCV · Pandas · Matplotlib",
      githubUrl: "https://github.com/rishiii22q-pixel/vehicle-detection-tracking-analytics",
      problem: "Traffic video feeds contain vital mobility insights, but manual vehicle counting is slow, inconsistent, and incapable of scaling across multi-lane camera networks.",
      solution: "Built an end-to-end computer-vision pipeline that detects and tracks each vehicle in real time, assigning persistent IDs and logging directional boundary crossings (IN/OUT counts) directly to structured CSV. Utilized Pandas and Matplotlib to analyze traffic volume distribution, peak hours, and trends by vehicle class.",
      dataFlow: "Video stream → YOLO11 detection → ByteTrack tracking → structured CSV logs → Pandas & Matplotlib charts",
      result: "Achieved 98.4% tracking accuracy with 30+ FPS edge inference across 15+ benchmark traffic video streams with automated directional IN/OUT analytics.",
    },
    {
      title: "Drone Control System for Multiple Applications",
      tech: "Python · Raspberry Pi 5 · YOLO · Machine Learning · MATLAB",
      problem: "Detecting fires, crop diseases, and invasive weeds across expansive areas through manual ground inspection is slow, hazardous, and delays urgent interventions.",
      solution: "Developed an AI-powered UAV that captures live camera frames to detect wildfire hazards, identify crop disease, classify invasive weeds, and estimate density, accelerating emergency response and sustainable precision farming.",
      dataFlow: "Live camera frames → edge ML inference (Raspberry Pi 5) → real-time detection output → autonomous alert/decision",
      result: "98.87% detection accuracy running at 30 FPS inference on Raspberry Pi 5 across 4 critical classes (Fire, Smoke, Crop Disease, Invasive Weeds). Published in IEEE ICSCSA-2025.",
    },
    {
      title: "Real-Time Water pH Monitoring System",
      tech: "IoT · Submersible Sensors · Telemetry · Embedded C++ · Dashboard",
      githubUrl: "https://github.com/rishikeshwaran/water-ph-monitoring",
      problem: "Manual testing of water quality in treatment and industrial plants is infrequent and error-prone, delaying critical intervention during hazardous chemical or pH deviations.",
      solution: "Engineered an IoT water quality monitoring system integrating hardware sensors with real-time backend telemetry. Continuously tracks pH levels, triggers automated alerts for abnormal readings, and renders live sensor metrics and historical trend charts on a responsive web dashboard.",
      dataFlow: "Submersible pH Sensors → Microcontroller ADC Conversion → Telemetry Stream → Real-Time Web Dashboard & Threshold Alert Engine",
      result: "Continuous sub-second water quality monitoring with instantaneous alert triggering and compliance data logging.",
    },
    {
      title: "IoT-Based Smart Handbag for Women’s Safety",
      tech: "Sensors · GSM · GPS · Embedded Systems · Biometrics",
      problem: "In threatening emergencies, a victim often cannot reach her phone or call for help, and delays in transmitting coordinates significantly escalate risk.",
      solution: "Engineered an embedded IoT safety system continuously monitoring heart rate and motion telemetry. When physiological stress crosses danger thresholds, the device autonomously transmits live GPS coordinates and SOS SMS alerts to emergency contacts and police. Secured by biometric fingerprint access.",
      dataFlow: "Sensor readings → threshold logic → GSM/GPS module → instantaneous emergency SOS alert",
      result: "Published in MDPI Engineering Proceedings (Paper ID: 21186).",
    },
    {
      title: "LoanLender: Digital Loan Management Platform",
      tech: "Web Application · SQL · Relational Database Engine",
      problem: "Managing loan applications, borrower credentials, and fragmented repayments across scattered records causes calculation discrepancies and poor compliance tracking.",
      solution: "Architected a centralized financial platform that stores structured borrower and repayment data in normalized relational schemas, tracking payment statuses, interest schedules, and audit queries.",
      dataFlow: "Borrower entry → SQL schema validation → status tracking → financial ledger reports",
      result: "Centralized loan ledger eliminating record duplication with rapid sub-second SQL financial query execution.",
    },
    {
      title: "QuestLog: Gamified Progress Tracker",
      tech: "JavaScript · Web Development · Local Storage",
      problem: "Individuals struggle to remain consistent with daily routines and learning milestones because incremental progress remains invisible day-to-day.",
      solution: "Built a game-inspired productivity web application that logs daily tasks, completion velocity, and streaks—turning behavioral habit data into clear visual progress feedback and achievement metrics.",
      dataFlow: "Task check-in → streak calculation engine → XP aggregation → visual progress dashboards",
      result: "Elevated routine retention through instant feedback loops and visual completion charts.",
    },
    {
      title: "Isaithalammm: Music Streaming Web App",
      tech: "JavaScript · JioSaavn API · Responsive UI",
      problem: "Listeners demand fast, low-latency song discovery and uninterrupted playback across mobile and desktop interfaces.",
      solution: "Developed a responsive web application that interfaces directly with the JioSaavn API, parsing asynchronous JSON payloads in real time for dynamic music search, playlist caching, and seamless audio playback.",
      dataFlow: "User query → JioSaavn live API → asynchronous JSON parsing → dynamic audio player stream",
      result: "Seamless low-latency streaming playback with instant query indexing across all viewports.",
    },
  ];

  const publications = [
    {
      title: "Automated Smart Handbag with Enhanced Women’s Safety Using Cutting-Edge Technology",
      venue: "Engineering Proceedings (MDPI) · Paper ID: 21186",
      date: "2024 – 2025",
      details:
        "An IoT-based automated safety system combining fingerprint authentication, continuous heart-rate and motion sensing, and GSM/GPS tracking to detect emergencies automatically and transmit live location alerts without requiring manual action from the user.",
    },
    {
      title: "Transformations/Constraints of UAV with Dynamic Modelling",
      venue: "5th International Conference on Soft Computing for Security Applications (ICSCSA-2025) · IEEE Xplore",
      date: "August 2025",
      details:
        "Research on UAV dynamic flight modelling using Newton-Euler equations and PID flight stabilization constraints, directly supporting AI-driven autonomous emergency and agricultural drone systems.",
    },
  ];

  const skills = [
    {
      category: "Data Analysis & Science",
      items: ["Python", "SQL (Advanced Queries)", "Pandas", "NumPy", "Exploratory Data Analysis (EDA)", "Data Cleaning", "Matplotlib & Seaborn", "Statistical Modeling"],
    },
    {
      category: "Machine Learning & AI",
      items: ["Scikit-Learn", "Deep Learning", "CNN Architectures", "Model Evaluation & Metrics", "Edge AI Optimization", "Predictive Analytics"],
    },
    {
      category: "Computer Vision",
      items: ["YOLO11", "YOLO v6", "ByteTrack", "OpenCV", "Real-Time Object Detection & Tracking", "Image Preprocessing", "Video Analytics"],
    },
    {
      category: "Autonomous Systems & IoT",
      items: ["Raspberry Pi 5", "UAV Flight Dynamics (6-DOF)", "MATLAB & PID Control", "IoT Telemetry", "GSM/GPS Hardware", "Biometric Sensors"],
    },
    {
      category: "Software Engineering & Tools",
      items: ["JavaScript", "HTML5 & CSS3", "React", "REST APIs", "Git & GitHub", "Figma (Dashboard Prototyping)"],
    },
  ];

  return (
    <PageWrapper>
      {/* Header */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6"
        >
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400 mb-3 block">
              Curriculum Vitae / Resume
            </span>
            <h1 className="text-4xl md:text-5xl font-black text-white mb-2 tracking-tight">
              Rishikeshwaran <span className="gradient-text">B R</span>
            </h1>
            <p className="text-slate-300 font-medium text-base sm:text-lg">
              Data Analyst · Data Scientist · ML Engineer · AI Engineer
            </p>
          </div>

          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="/resume.pdf"
            download="Rishikeshwaran_BR_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-lg shadow-cyan-500/25 hover:from-cyan-600 hover:to-indigo-700 transition-all cursor-pointer"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            Download Official PDF
          </motion.a>
        </motion.div>

        {/* Contact bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="flex flex-wrap items-center gap-4 mt-6 text-sm text-slate-400 border-y border-slate-800/80 py-4"
        >
          <a href="mailto:rishiii22q@gmail.com" className="hover:text-cyan-400 transition-colors flex items-center gap-1.5">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>
            rishiii22q@gmail.com
          </a>
          <span className="text-slate-700">·</span>
          <a href="tel:+918870790122" className="hover:text-cyan-400 transition-colors">
            +91 88707 90122
          </a>
          <span className="text-slate-700">·</span>
          <a href="https://www.linkedin.com/in/rishikeshwaranbr" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition-colors">
            linkedin.com/in/rishikeshwaranbr
          </a>
          <span className="text-slate-700">·</span>
          <a href="https://github.com/rishikeshwaran" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition-colors">
            github.com/rishikeshwaran
          </a>
          <span className="text-slate-700">·</span>
          <span className="text-slate-400">Chennai, Tamil Nadu, India</span>
        </motion.div>
      </section>

      {/* Main Resume Content */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
        {/* Education */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-9 h-9 rounded-lg bg-cyan-500/10 text-cyan-400 flex items-center justify-center text-lg">🎓</div>
            <h2 className="text-xl font-bold text-white tracking-wide">Education</h2>
            <div className="flex-1 h-px bg-slate-800" />
          </div>

          <div className="space-y-4 ml-2 sm:ml-4">
            {education.map((edu, idx) => (
              <div key={idx} className="glass-card rounded-xl p-5 border border-slate-800/80">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1 mb-2">
                  <h3 className="text-base font-bold text-white">{edu.degree}</h3>
                  <span className="text-xs font-mono text-cyan-400">{edu.duration}</span>
                </div>
                <p className="text-sm text-slate-400 font-medium mb-3">{edu.institution}</p>
                <ul className="space-y-1.5">
                  {edu.details.map((d, i) => (
                    <li key={i} className="text-sm text-slate-300 flex items-start gap-2">
                      <span className="text-cyan-400 shrink-0 mt-1">▹</span>
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Technical Projects */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-9 h-9 rounded-lg bg-indigo-500/10 text-indigo-400 flex items-center justify-center text-lg">🚀</div>
            <h2 className="text-xl font-bold text-white tracking-wide">Technical Projects</h2>
            <div className="flex-1 h-px bg-slate-800" />
          </div>

          <div className="space-y-6 ml-2 sm:ml-4">
            {projects.map((proj, idx) => (
              <div key={idx} className="glass-card rounded-xl p-6 border border-slate-800/80 hover:border-cyan-500/30 transition-colors">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 mb-2">
                  <h3 className="text-lg font-bold text-white">{idx + 1}. {proj.title}</h3>
                  {proj.githubUrl && (
                    <a
                      href={proj.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-mono text-cyan-400 hover:text-cyan-300 transition-colors shrink-0 bg-cyan-500/10 border border-cyan-500/20 px-2.5 py-1 rounded-md"
                    >
                      <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                      View GitHub Repo →
                    </a>
                  )}
                </div>
                <div className="inline-block px-2.5 py-0.5 rounded-md bg-cyan-500/10 border border-cyan-500/20 text-xs font-mono text-cyan-300 mb-4">
                  Tech: {proj.tech}
                </div>

                <div className="space-y-3 text-sm">
                  <div>
                    <span className="font-semibold text-rose-400">Problem: </span>
                    <span className="text-slate-300">{proj.problem}</span>
                  </div>
                  <div>
                    <span className="font-semibold text-emerald-400">Solution: </span>
                    <span className="text-slate-300">{proj.solution}</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-900/60 border border-slate-800/90 font-mono text-xs text-indigo-300">
                    <span className="text-slate-400">Real-time data flow: </span>
                    {proj.dataFlow}
                  </div>
                  <div>
                    <span className="font-semibold text-amber-400">Result: </span>
                    <span className="text-slate-200">{proj.result}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Experience & Internships */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-9 h-9 rounded-lg bg-purple-500/10 text-purple-400 flex items-center justify-center text-lg">💼</div>
            <h2 className="text-xl font-bold text-white tracking-wide">Internships (Framed for Data Roles)</h2>
            <div className="flex-1 h-px bg-slate-800" />
          </div>

          <div className="space-y-5 ml-2 sm:ml-4">
            {internships.map((intern, idx) => (
              <div key={idx} className="glass-card rounded-xl p-5 border border-slate-800/80">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1 mb-1">
                  <h3 className="text-base font-bold text-white">{intern.role}</h3>
                  <span className="text-xs font-mono text-purple-400">{intern.duration}</span>
                </div>
                <p className="text-sm text-cyan-400 font-medium mb-3">{intern.organization}</p>
                <ul className="space-y-2">
                  {intern.details.map((d, i) => (
                    <li key={i} className="text-sm text-slate-300 flex items-start gap-2 leading-relaxed">
                      <span className="text-purple-400 shrink-0 mt-1">▹</span>
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Publications */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-9 h-9 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center text-lg">📄</div>
            <h2 className="text-xl font-bold text-white tracking-wide">Research Publications</h2>
            <div className="flex-1 h-px bg-slate-800" />
          </div>

          <div className="space-y-4 ml-2 sm:ml-4">
            {publications.map((pub, idx) => (
              <div key={idx} className="glass-card rounded-xl p-5 border border-slate-800/80">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1 mb-1">
                  <h3 className="text-base font-bold text-white leading-snug">{pub.title}</h3>
                  <span className="text-xs font-mono text-emerald-400 shrink-0">{pub.date}</span>
                </div>
                <p className="text-xs font-semibold text-cyan-300 mb-3">{pub.venue}</p>
                <p className="text-sm text-slate-300 leading-relaxed">{pub.details}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Technical Skills Matrix */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-9 h-9 rounded-lg bg-cyan-500/10 text-cyan-400 flex items-center justify-center text-lg">⚡</div>
            <h2 className="text-xl font-bold text-white tracking-wide">Technical Skills</h2>
            <div className="flex-1 h-px bg-slate-800" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 ml-2 sm:ml-4">
            {skills.map((cat, idx) => (
              <div key={idx} className="glass-card rounded-xl p-4 border border-slate-800/80">
                <h3 className="text-sm font-bold text-cyan-400 mb-3">{cat.category}</h3>
                <div className="flex flex-wrap gap-2">
                  {cat.items.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="px-2.5 py-1 text-xs rounded-md bg-slate-900/80 border border-slate-700/60 text-slate-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Bottom CTA */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <div className="glass-card rounded-2xl p-8 border border-slate-800/80">
          <h3 className="text-xl font-bold text-white mb-2">Ready to discuss an opportunity or project?</h3>
          <p className="text-slate-400 mb-6 text-sm">
            Let&apos;s talk about Data Analytics, Machine Learning engineering, or AI systems.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <GlassButton href="/contact" variant="primary">
              Contact Me
            </GlassButton>
            <GlassButton href="/projects" variant="ghost">
              View All Projects →
            </GlassButton>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
