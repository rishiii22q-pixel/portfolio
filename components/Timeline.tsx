"use client";

import { motion } from "framer-motion";

interface TimelineItem {
  id: string;
  role: string;
  company: string;
  duration: string;
  description: string;
  skills: string[];
  achievements: string[];
}

export function Timeline({ items }: { items: TimelineItem[] }) {
  return (
    <div className="relative">
      {/* Vertical line */}
      <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-indigo-500/50 via-purple-500/30 to-transparent" />

      <div className="space-y-12">
        {items.map((item, idx) => {
          const isEven = idx % 2 === 0;

          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              viewport={{ once: true, margin: "-50px" }}
              className={`relative flex flex-col md:flex-row items-start ${
                isEven ? "md:flex-row" : "md:flex-row-reverse"
              }`}
            >
              {/* Dot */}
              <div className="absolute left-6 md:left-1/2 -translate-x-1/2 z-10">
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ duration: 0.4, delay: idx * 0.1 + 0.2 }}
                  viewport={{ once: true }}
                  className="w-4 h-4 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 ring-4 ring-slate-950/80"
                />
              </div>

              {/* Content */}
              <div
                className={`ml-16 md:ml-0 md:w-[calc(50%-2rem)] ${
                  isEven ? "md:pr-8 md:text-right" : "md:pl-8"
                }`}
              >
                <div className="glass-card rounded-2xl p-6 hover:border-indigo-500/20 transition-all duration-300">
                  {/* Duration badge */}
                  <div
                    className={`inline-block px-3 py-1 rounded-full text-xs font-medium bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 mb-3`}
                  >
                    {item.duration}
                  </div>

                  <h3 className="text-lg font-bold text-white mb-1">{item.role}</h3>
                  <p className="text-indigo-400 font-medium text-sm mb-3">{item.company}</p>
                  <p className="text-slate-400 text-sm mb-4 leading-relaxed">{item.description}</p>

                  {/* Skills */}
                  <div className={`flex flex-wrap gap-2 mb-4 ${isEven ? "md:justify-end" : ""}`}>
                    {item.skills.map((skill, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 text-xs font-medium bg-purple-500/10 text-purple-300 rounded-md border border-purple-500/20"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  {/* Achievements */}
                  <ul className={`space-y-1.5 ${isEven ? "md:text-left" : ""}`}>
                    {item.achievements.map((a, i) => (
                      <li key={i} className="text-xs text-slate-400 flex items-start gap-2">
                        <span className="text-indigo-400 mt-0.5 shrink-0">▹</span>
                        <span>{a}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
