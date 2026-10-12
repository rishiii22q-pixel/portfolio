"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const titles = [
  "Data Analyst",
  "Data Scientist",
  "ML Engineer",
  "AI Engineer",
];

export function TypewriterTitle() {
  const [titleIndex, setTitleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [speed, setSpeed] = useState(120);

  useEffect(() => {
    const currentFullTitle = titles[titleIndex];

    const timer = setTimeout(() => {
      if (!isDeleting) {
        // Typing forward
        setDisplayText(currentFullTitle.slice(0, displayText.length + 1));

        if (displayText.length + 1 === currentFullTitle.length) {
          // Pause before deleting
          setSpeed(2000);
          setIsDeleting(true);
        } else {
          setSpeed(90 + Math.random() * 30);
        }
      } else {
        // Deleting backward
        setDisplayText(currentFullTitle.slice(0, displayText.length - 1));

        if (displayText.length === 0) {
          setIsDeleting(false);
          setTitleIndex((prev) => (prev + 1) % titles.length);
          setSpeed(400);
        } else {
          setSpeed(45);
        }
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, titleIndex, speed]);

  return (
    <div className="flex flex-col items-center justify-center my-3">
      {/* Dynamic Typewriter text */}
      <div className="inline-flex items-center text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight min-h-[3rem]">
        <span className="text-slate-400 mr-2 font-normal text-xl sm:text-2xl">Specializing in</span>
        <span className="bg-gradient-to-r from-cyan-400 via-indigo-400 to-fuchsia-400 bg-clip-text text-transparent drop-shadow-sm font-black">
          {displayText}
        </span>
        <motion.span
          animate={{ opacity: [0, 1, 0] }}
          transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
          className="inline-block w-[3px] h-7 sm:h-9 ml-1.5 bg-cyan-400 rounded-sm shadow-[0_0_10px_rgba(34,211,238,0.8)]"
        />
      </div>

      {/* Static Sub-Bar with all 4 titles */}
      <div className="flex flex-wrap items-center justify-center gap-2 mt-2 text-xs sm:text-sm font-medium text-slate-400/90">
        {titles.map((title, idx) => {
          const isActive = titles[titleIndex] === title;
          return (
            <div key={title} className="flex items-center">
              <span
                className={`transition-all duration-300 px-2 py-0.5 rounded-md ${
                  isActive
                    ? "text-cyan-300 font-semibold bg-cyan-500/10 border border-cyan-500/30 shadow-[0_0_12px_rgba(6,182,212,0.15)]"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                {title}
              </span>
              {idx < titles.length - 1 && (
                <span className="text-slate-600 mx-1 select-none">·</span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
