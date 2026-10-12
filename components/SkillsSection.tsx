"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

interface Skill {
  name: string;
  level: number; // 0-100
  color?: string;
}

interface SkillCategory {
  title: string;
  icon: string;
  skills: Skill[];
}

function SkillBarItem({ skill, delay }: { skill: Skill; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-30px" });

  const barColor = skill.color || "from-indigo-500 via-purple-500 to-pink-500";

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay }}
      viewport={{ once: true }}
      className="group"
    >
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium text-slate-300 group-hover:text-white transition-colors">
          {skill.name}
        </span>
        <span className="text-xs font-mono text-slate-500 group-hover:text-indigo-400 transition-colors">
          {skill.level}%
        </span>
      </div>
      <div className="h-2 bg-slate-800/50 rounded-full overflow-hidden">
        <motion.div
          className={`h-full rounded-full bg-gradient-to-r ${barColor} relative`}
          initial={{ width: 0 }}
          animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
          transition={{ duration: 1.2, delay: delay + 0.2, ease: [0.4, 0, 0.2, 1] }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-[shimmer_2s_infinite]" />
        </motion.div>
      </div>
    </motion.div>
  );
}

export function SkillsSection({ categories }: { categories: SkillCategory[] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {categories.map((category, catIdx) => (
        <motion.div
          key={catIdx}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: catIdx * 0.15 }}
          viewport={{ once: true }}
          className="glass-card rounded-2xl p-6"
        >
          {/* Category Header */}
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center text-xl">
              {category.icon}
            </div>
            <h3 className="text-lg font-bold text-white">{category.title}</h3>
          </div>

          {/* Skill Bars */}
          <div className="space-y-4">
            {category.skills.map((skill, skillIdx) => (
              <SkillBarItem
                key={skillIdx}
                skill={skill}
                delay={skillIdx * 0.08}
              />
            ))}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
