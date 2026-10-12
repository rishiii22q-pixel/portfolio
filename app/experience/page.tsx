"use client";

import { Timeline } from "@/components/Timeline";
import { SectionHeading, GlassButton, PageWrapper } from "@/components/ui";
import { internships } from "@/data/internships";
import { motion } from "framer-motion";

export default function ExperiencePage() {
  const timelineItems = internships.map((i) => ({
    id: i.id,
    role: i.role,
    company: i.company,
    duration: i.duration,
    description: i.description,
    skills: i.skills,
    achievements: i.achievements,
  }));

  return (
    <PageWrapper>
      {/* Header */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400 mb-3 block">
            Experience & Fieldwork
          </span>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-4 leading-tight tracking-tight">
            Industry Experience & <span className="gradient-text">Internships</span>
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            Practical field training framed through data storytelling, real-time industrial telemetry monitoring,
            and engineering validation standards.
          </p>
        </motion.div>
      </section>

      {/* Timeline */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Timeline items={timelineItems} />
      </section>

      <div className="section-divider max-w-2xl mx-auto" />

      {/* Additional Info */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="glass-card rounded-2xl p-8 md:p-10"
        >
          <div className="flex items-start gap-4 mb-6">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500/20 to-indigo-500/20 flex items-center justify-center text-xl shrink-0">
              💡
            </div>
            <div>
              <h3 className="text-xl font-bold text-white mb-2">Applied Engineering & Data Discipline</h3>
              <p className="text-slate-300 leading-relaxed text-sm">
                These industrial experiences ground my work in reality: whether structuring intuitive KPI dashboards
                for cross-functional leaders, handling continuous industrial sensor streams, or performing rigorous fault isolation.
                I bring this end-to-end reliability to machine learning engineering, data science, and analytical modeling.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-4 mt-6 ml-16">
            <GlassButton href="/projects" variant="primary">
              View Projects
            </GlassButton>
            <GlassButton href="/publications" variant="secondary">
              View Publications
            </GlassButton>
          </div>
        </motion.div>
      </section>
    </PageWrapper>
  );
}
