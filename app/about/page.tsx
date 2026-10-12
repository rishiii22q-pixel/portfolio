"use client";

import { motion } from "framer-motion";
import { SectionHeading, GlassButton, PageWrapper } from "@/components/ui";
import { SkillsSection } from "@/components/SkillsSection";
import { StatsBar } from "@/components/StatsBar";
import { skillCategories } from "@/data/skills";

export default function AboutPage() {
  const stats = [
    { end: 5, suffix: "+", label: "Production & Research Projects" },
    { end: 2, suffix: "", label: "Peer-Reviewed Research Papers" },
    { end: 99, suffix: "%", label: "Model Detection Accuracy" },
    { end: 3, suffix: "", label: "Industry Fieldwork Internships" },
  ];

  const domainPillars = [
    {
      icon: "📊",
      title: "Data Analytics & Insights",
      subtitle: "SQL · Python · Pandas · NumPy · EDA",
      description: "Extracting actionable intelligence from raw operational records and video streams. Translating unstructured data into structured schemas, KPI charts, and executive reporting.",
      tags: ["SQL Queries", "Pandas", "NumPy", "Matplotlib", "Data Cleaning", "Trend Analysis"],
    },
    {
      icon: "🧠",
      title: "Machine Learning & Modeling",
      subtitle: "Scikit-Learn · Deep Learning · CNNs",
      description: "Building predictive modeling pipelines, feature engineering, and neural network classification for emergency detection, anomaly isolation, and decision support.",
      tags: ["Scikit-Learn", "CNN", "Model Evaluation", "Predictive Pipelines", "Edge AI"],
    },
    {
      icon: "👁️",
      title: "Computer Vision & Video Analytics",
      subtitle: "YOLO11 · ByteTrack · OpenCV · Real-Time Inference",
      description: "Developing real-time detection and tracking pipelines. Engineered vehicle traffic analytics with persistent object IDs and directional virtual boundary counting.",
      tags: ["YOLO11", "ByteTrack", "OpenCV", "Object Tracking", "Directional Counting"],
    },
    {
      icon: "🛸",
      title: "Autonomous Edge & IoT Systems",
      subtitle: "Raspberry Pi 5 · MATLAB · PID Control · Telemetry",
      description: "Deploying high-throughput edge inference models on aerial robotics and microcontrollers. Modeling 6-DOF UAV dynamics and designing automated emergency alert logic.",
      tags: ["Raspberry Pi 5", "MATLAB", "PID Tuning", "IoT Sensors", "GSM/GPS"],
    },
  ];

  const credentials = [
    {
      type: "Education",
      title: "Bachelor of Engineering (B.E.)",
      field: "Electrical & Electronics Engineering (EEE)",
      institution: "Sri Sai Ram Institute of Technology, Chennai",
      timeline: "2022 – 2026",
      keyPoints: [
        "Final Year Capstone: Autonomous UAV Control System with Edge ML & Computer Vision",
        "Rigorous coursework in computational analysis, linear systems, signals, and control engineering",
        "Project ID: SIT2026EEPJ801016 — Published in IEEE Xplore",
      ],
    },
    {
      type: "Research Publication",
      title: "Automated Smart Handbag with Enhanced Women’s Safety",
      field: "Engineering Proceedings (MDPI)",
      institution: "Paper ID: 21186",
      timeline: "2024 – 2025",
      keyPoints: [
        "Authored research on biometric sensor fusion and automated GSM/GPS SOS telemetry",
        "Peer-reviewed publication presenting fail-safe autonomous emergency dispatch logic",
      ],
    },
    {
      type: "Research Publication",
      title: "Transformations/Constraints of UAV with Dynamic Modelling",
      field: "IEEE Xplore · 5th International Conference on Soft Computing (ICSCSA-2025)",
      institution: "DOI: 10.1109/ICSCSA66339.2025.11170761",
      timeline: "August 2025",
      keyPoints: [
        "Newton-Euler 6-DOF dynamic modeling and MATLAB-based simulation for quadcopter stabilization",
        "Supports real-time aerial fire tracking and precision agriculture computer vision",
      ],
    },
  ];

  return (
    <PageWrapper>
      {/* Hero / Executive Introduction */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Main Bio */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-8 space-y-6"
          >
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400 mb-2 block">
                Executive Profile
              </span>
              <h1 className="text-4xl md:text-5xl font-black text-white leading-tight tracking-tight">
                About <span className="gradient-text">Rishikeshwaran B R</span>
              </h1>
              <p className="text-sm sm:text-base font-medium text-cyan-300 mt-2">
                Data Analyst · Data Scientist · ML Engineer · AI Engineer
              </p>
            </div>

            <div className="space-y-4 text-slate-300 leading-relaxed text-sm sm:text-base font-normal">
              <p>
                I am a results-oriented engineering graduate specialized in turning raw data into strategic insights and deploying high-performance machine learning models for real-world environments. My foundation in Electrical & Electronics Engineering from Sri Sai Ram Institute of Technology bridges algorithmic software with practical hardware systems.
              </p>
              <p>
                In analytics, I leverage SQL, Python, Pandas, and Matplotlib to extract patterns, uncover trends, and automate structured reporting—exemplified by my real-time vehicle detection and traffic analytics pipeline. In artificial intelligence, I build and deploy YOLO-based computer vision (YOLO11, ByteTrack) and deep neural networks on edge platforms like Raspberry Pi 5.
              </p>
              <p>
                As a published researcher in both <strong className="text-cyan-400">MDPI Engineering Proceedings</strong> and <strong className="text-indigo-400">IEEE Xplore (ICSCSA-2025)</strong>, I combine mathematical rigor with clean code architecture to solve complex mobility, emergency response, and data challenges.
              </p>
            </div>

            <div className="flex flex-wrap gap-4 pt-2">
              <GlassButton href="/projects" variant="primary">
                Explore Projects →
              </GlassButton>
              <GlassButton href="/resume" variant="secondary">
                View Full Resume
              </GlassButton>
              <GlassButton href="/contact" variant="ghost">
                Get In Touch
              </GlassButton>
            </div>
          </motion.div>

          {/* Quick Snapshot Card */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-4"
          >
            <div className="glass-card rounded-2xl p-6 border border-slate-800/80 space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 border-b border-slate-800 pb-3">
                Professional Snapshot
              </h3>

              <div className="space-y-3.5 text-xs sm:text-sm">
                <div>
                  <span className="text-slate-500 block text-[11px] uppercase tracking-wider">Primary Location</span>
                  <span className="text-white font-medium">Chennai, Tamil Nadu, India</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[11px] uppercase tracking-wider">Target Positions</span>
                  <span className="text-cyan-300 font-medium">Data Analyst, Data Scientist, ML / AI Engineer</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[11px] uppercase tracking-wider">Core Analytical Stack</span>
                  <span className="text-slate-200 font-mono text-xs">Python · SQL · Pandas · NumPy · Matplotlib</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[11px] uppercase tracking-wider">Computer Vision & AI</span>
                  <span className="text-slate-200 font-mono text-xs">YOLO11 · ByteTrack · OpenCV · CNN</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[11px] uppercase tracking-wider">Academic Degree</span>
                  <span className="text-white font-medium">B.E. in EEE (Sri Sai Ram Institute of Technology)</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[11px] uppercase tracking-wider">Publications</span>
                  <span className="text-indigo-300 font-medium">2 Peer-Reviewed Papers (MDPI & IEEE)</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <StatsBar stats={stats} />
      </section>

      <div className="section-divider max-w-2xl mx-auto" />

      {/* Domain Pillars */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <SectionHeading
          label="Core Competencies"
          title="Technical Focus Areas"
          description="Disciplines where I combine analytical reasoning, algorithmic models, and production code."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {domainPillars.map((pillar, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="glass-card rounded-2xl p-6 sm:p-8 border border-slate-800/80 hover:border-cyan-500/30 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3.5 mb-3">
                  <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-2xl shrink-0">
                    {pillar.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white leading-snug">{pillar.title}</h3>
                    <p className="text-xs font-mono text-cyan-400">{pillar.subtitle}</p>
                  </div>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed mb-6 font-normal">
                  {pillar.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-800/80">
                {pillar.tags.map((tag, tIdx) => (
                  <span
                    key={tIdx}
                    className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <div className="section-divider max-w-2xl mx-auto" />

      {/* Education & Academic Credentials */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <SectionHeading
          label="Credentials"
          title="Education & Research"
          description="Formal academic degrees and peer-reviewed international scientific contributions."
        />

        <div className="space-y-6">
          {credentials.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="glass-card rounded-2xl p-6 sm:p-8 border border-slate-800/80"
            >
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 mb-2">
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-cyan-400 block mb-1">
                    {item.type}
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold text-white">{item.title}</h3>
                  <p className="text-sm text-slate-300 font-medium mt-0.5">{item.field}</p>
                  <p className="text-xs text-slate-400">{item.institution}</p>
                </div>
                <span className="text-xs font-mono px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-slate-400 shrink-0">
                  {item.timeline}
                </span>
              </div>

              <ul className="mt-4 space-y-2 border-t border-slate-800/80 pt-4">
                {item.keyPoints.map((pt, pIdx) => (
                  <li key={pIdx} className="text-xs sm:text-sm text-slate-300 flex items-start gap-2">
                    <span className="text-cyan-400 shrink-0 mt-0.5">▹</span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </section>

      <div className="section-divider max-w-2xl mx-auto" />

      {/* Skills Matrix */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <SectionHeading
          label="Tooling & Stack"
          title="Technical Skills Breakdown"
          description="Detailed breakdown of analytical tools, programming languages, and AI frameworks."
        />
        <SkillsSection categories={skillCategories} />
      </section>

      <div className="section-divider max-w-2xl mx-auto" />

      {/* CTA */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card rounded-3xl p-10 sm:p-14 text-center border border-slate-800/80"
        >
          <h2 className="text-2xl sm:text-3xl font-black text-white mb-3">
            Interested in connecting or hiring?
          </h2>
          <p className="text-slate-400 max-w-lg mx-auto mb-8 text-sm sm:text-base">
            I am actively exploring roles in Data Analytics, Data Science, Machine Learning, and Computer Vision.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <GlassButton href="/contact" variant="primary">
              Contact Me Directly
            </GlassButton>
            <GlassButton
              href="https://www.linkedin.com/in/rishikeshwaranbr"
              variant="secondary"
              external
            >
              Connect on LinkedIn
            </GlassButton>
          </div>
        </motion.div>
      </section>
    </PageWrapper>
  );
}
