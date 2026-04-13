"use client";

import { InternshipCard } from "@/components/InternshipCard";
import { internships } from "@/data/internships";
import { motion } from "framer-motion";

export default function InternshipsPage() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-4">Internships & Experience</h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl">
            My professional journey showcasing roles, responsibilities, and key achievements in
            software development.
          </p>
        </motion.div>
      </section>

      {/* Internships Timeline */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="space-y-8">
          {internships.map((internship, idx) => (
            <InternshipCard key={internship.id} internship={internship} index={idx} />
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 bg-blue-50 dark:bg-blue-900/20 rounded-xl p-8 border border-blue-200 dark:border-blue-800"
        >
          <h3 className="text-2xl font-bold mb-4">Looking for More?</h3>
          <p className="text-slate-700 dark:text-slate-300 mb-6">
            Beyond these formal internships, I&apos;ve built diverse projects ranging from music
            streaming platforms to IoT monitoring systems and autonomous drone applications. Check out
            my projects section to see detailed case studies and implementations.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="/projects"
              className="px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              View Projects
            </a>
            <a
              href="/contact"
              className="px-6 py-2 border-2 border-blue-600 text-blue-600 dark:text-blue-400 rounded-lg font-medium hover:bg-blue-50 dark:hover:bg-slate-800 transition-colors"
            >
              Contact Me
            </a>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
