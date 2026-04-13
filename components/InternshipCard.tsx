"use client";

import { Internship } from "@/data/internships";
import { motion } from "framer-motion";

interface InternshipCardProps {
  internship: Internship;
  index: number;
}

export function InternshipCard({ internship, index }: InternshipCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300 border-l-4 border-blue-600"
    >
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">
            {internship.role}
          </h3>
          <p className="text-slate-600 dark:text-slate-400 font-medium">{internship.company}</p>
          <p className="text-sm text-slate-500 dark:text-slate-500">{internship.duration}</p>
        </div>
      </div>

      <p className="text-slate-700 dark:text-slate-300 mb-4">{internship.description}</p>

      {/* Skills */}
      <div className="mb-4">
        <h4 className="text-sm font-semibold text-slate-900 dark:text-white mb-2">Skills:</h4>
        <div className="flex flex-wrap gap-2">
          {internship.skills.map((skill, idx) => (
            <span
              key={idx}
              className="px-3 py-1 text-xs font-medium bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 rounded-full"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Achievements */}
      <div>
        <h4 className="text-sm font-semibold text-slate-900 dark:text-white mb-2">
          Achievements:
        </h4>
        <ul className="space-y-1">
          {internship.achievements.map((achievement, idx) => (
            <li key={idx} className="text-sm text-slate-700 dark:text-slate-300 flex items-start">
              <span className="mr-3 text-blue-600 dark:text-blue-400">✓</span>
              <span>{achievement}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}
