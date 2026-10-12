"use client";

import { ParticleHero } from "@/components/ParticleHero";
import { StatsBar } from "@/components/StatsBar";
import { SkillsSection } from "@/components/SkillsSection";
import { ProjectCard } from "@/components/ProjectCard";
import { TypewriterTitle } from "@/components/TypewriterTitle";
import { SectionHeading, GlassButton, PageWrapper } from "@/components/ui";
import { projects } from "@/data/projects";
import { skillCategories } from "@/data/skills";
import { motion, type Variants } from "framer-motion";
import Link from "next/link";

export default function Home() {
  const featuredProjects = projects.filter((p) => p.featured).slice(0, 3);

  const stats = [
    { end: 5, suffix: "+", label: "Projects Built" },
    { end: 2, suffix: "", label: "Research Papers (MDPI & IEEE)" },
    { end: 99, suffix: "%", label: "Model Detection Accuracy" },
    { end: 3, suffix: "", label: "Industry Internships" },
  ];

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <PageWrapper>
      {/* ===== HERO SECTION ===== */}
      <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden pt-12 pb-16">
        <ParticleHero />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.4, 0, 0.2, 1] }}
          >
            {/* Status badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6 border border-emerald-500/20 shadow-[0_0_20px_rgba(16,185,129,0.1)]"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs sm:text-sm text-slate-300 font-medium">
                Open for Data Science, ML & AI Roles
              </span>
            </motion.div>

            {/* Name */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black mb-3 tracking-tight"
            >
              <span className="text-white">Hi, I&apos;m </span>
              <span className="gradient-text glow-text">
                Rishikeshwaran
              </span>
            </motion.h1>

            {/* Rotating Title (Typing effect) */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.45 }}
              className="mb-6"
            >
              <TypewriterTitle />
            </motion.div>

            {/* Subtext (2-3 lines) */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-base sm:text-lg md:text-xl text-slate-300 max-w-3xl mx-auto mb-8 leading-relaxed font-normal"
            >
              I turn data into insights and build machine learning systems that work in the real world.
              From YOLO-based computer vision on drones to SQL and Python analytics, I enjoy solving problems
              with data, models, and clean code. Researcher with published work in AI-powered autonomous systems.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.75 }}
              className="flex flex-wrap gap-4 justify-center items-center mb-12"
            >
              <GlassButton href="/projects" variant="primary">
                View My Projects →
              </GlassButton>
              <a
                href="/resume.pdf"
                download="Rishikeshwaran_BR_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm glass text-white hover:border-cyan-500/40 hover:bg-white/10 transition-all shadow-lg cursor-pointer"
              >
                <svg className="w-4 h-4 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Download Resume
              </a>
              <GlassButton href="/contact" variant="ghost">
                Get In Touch
              </GlassButton>
            </motion.div>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            className="mt-14 inline-block"
          >
            <div className="w-6 h-10 rounded-full border-2 border-slate-700 flex items-start justify-center p-1.5">
              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(6,182,212,0.8)]"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* ===== STATS BAR ===== */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <StatsBar stats={stats} />
      </section>

      {/* ===== ABOUT PREVIEW ===== */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400 mb-3 block">
              About Me
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Translating complex data into{" "}
              <span className="gradient-text">intelligent action</span>
            </h2>
            <p className="text-slate-300 leading-relaxed mb-4">
              I specialize in Data Analytics, Machine Learning, and Computer Vision.
              Graduating in Electrical & Electronics Engineering from Sri Sai Ram Institute of Technology,
              I merge computational data intelligence with real-world engineering.
            </p>
            <p className="text-slate-400 leading-relaxed mb-8">
              From training YOLO11 and CNN models for sub-second aerial fire and disease detection
              to authoring research papers in IEEE and MDPI, I bring precision, clean architecture,
              and measurable business insight to every challenge.
            </p>
            <GlassButton href="/about" variant="ghost">
              Learn more about me →
            </GlassButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-4"
          >
            {[
              { icon: "📊", label: "Data Analytics", sub: "Python, SQL, Pandas" },
              { icon: "🧠", label: "Machine Learning", sub: "Predictive Models & DL" },
              { icon: "👁️", label: "Computer Vision", sub: "YOLO11, OpenCV, CNN" },
              { icon: "📚", label: "2 Research Papers", sub: "MDPI & IEEE ICSCSA" },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -4 }}
                className="glass-card rounded-2xl p-5 text-center"
              >
                <div className="text-3xl mb-2">{item.icon}</div>
                <div className="text-sm font-semibold text-white">{item.label}</div>
                <div className="text-xs text-slate-400 mt-1">{item.sub}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ===== FEATURED PROJECTS ===== */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <SectionHeading
          label="Portfolio"
          title="Featured Projects"
          description="Real-world projects spanning computer vision, machine learning drone automation, IoT telemetry, and web development."
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {featuredProjects.map((project, idx) => (
            <motion.div key={project.id} variants={itemVariants}>
              <ProjectCard project={project} index={idx} />
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <GlassButton href="/projects" variant="secondary">
            View All Projects ({projects.length}) →
          </GlassButton>
        </motion.div>
      </section>

      <div className="section-divider max-w-2xl mx-auto" />

      {/* ===== SKILLS ===== */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <SectionHeading
          label="Technical Proficiency"
          title="Skills & Tooling"
          description="Comprehensive toolkit across Data Analytics, Machine Learning, Computer Vision, and Engineering."
        />
        <SkillsSection categories={skillCategories} />
      </section>

      <div className="section-divider max-w-2xl mx-auto" />

      {/* ===== PUBLICATIONS HIGHLIGHT ===== */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <SectionHeading
          label="Research & Publications"
          title="Peer-Reviewed Publications"
          description="Authored research papers recognized in international journals and conference proceedings."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="glass-card rounded-2xl p-8 border-gradient flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start gap-4 mb-4">
                <div className="shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center text-xl">
                  📄
                </div>
                <div>
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 mb-1 inline-block">
                    IEEE Xplore (ICSCSA-2025)
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-white leading-snug">
                    Transformations/Constraints of UAV with Dynamic Modelling
                  </h3>
                </div>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                Published at 5th International Conference on Soft Computing for Security Applications.
                Covers Newton-Euler 6-DOF dynamics, PID flight stabilization, and MATLAB simulation for autonomous drones.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <GlassButton
                href="https://doi.org/10.1109/ICSCSA66339.2025.11170761"
                variant="primary"
                external
              >
                View on IEEE →
              </GlassButton>
              <GlassButton href="/publications" variant="ghost">
                Details
              </GlassButton>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            viewport={{ once: true }}
            className="glass-card rounded-2xl p-8 border-gradient flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start gap-4 mb-4">
                <div className="shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500/20 to-emerald-500/20 flex items-center justify-center text-xl">
                  📑
                </div>
                <div>
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 mb-1 inline-block">
                    MDPI Scientific Publishing
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-white leading-snug">
                    AI-Powered Real-Time Edge Vision and Autonomous Systems in UAVs
                  </h3>
                </div>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                High-throughput edge vision architecture featuring YOLO11 and CNN algorithms deployed
                on Raspberry Pi 5 for real-time wildfire identification and precision agricultural analytics.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <GlassButton href="/publications" variant="primary">
                Read Publication Info →
              </GlassButton>
              <GlassButton href="/publications" variant="ghost">
                View All Publications
              </GlassButton>
            </div>
          </motion.div>
        </div>
      </section>

      <div className="section-divider max-w-2xl mx-auto" />

      {/* ===== CTA ===== */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl p-12 md:p-16 text-center"
        >
          {/* Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/20 via-purple-600/20 to-pink-600/20 backdrop-blur-sm" />
          <div className="absolute inset-0 glass" />

          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Let&apos;s Build Something{" "}
              <span className="gradient-text">Exceptional</span>
            </h2>
            <p className="text-slate-400 max-w-lg mx-auto mb-8">
              Looking for a Data Analyst, ML Engineer, or AI specialist who solves real-world challenges
              with precision models and clean code?
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <GlassButton href="/contact" variant="primary">
                Start a Conversation
              </GlassButton>
              <GlassButton
                href="https://www.linkedin.com/in/rishikeshwaranbr"
                variant="secondary"
                external
              >
                Connect on LinkedIn
              </GlassButton>
            </div>
          </div>
        </motion.div>
      </section>
    </PageWrapper>
  );
}
