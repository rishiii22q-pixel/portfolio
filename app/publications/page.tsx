"use client";

import { publications } from "@/data/publications";
import { SectionHeading, GlassButton, PageWrapper } from "@/components/ui";
import { motion } from "framer-motion";

export default function PublicationsPage() {
  return (
    <PageWrapper>
      {/* Header */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-400 mb-3 block">
            Research
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
            Publications &{" "}
            <span className="gradient-text">Research</span>
          </h1>
          <p className="text-lg text-slate-400 max-w-2xl leading-relaxed">
            Peer-reviewed academic contributions in autonomous systems,
            dynamic modelling, and AI-powered drone technologies.
          </p>
        </motion.div>
      </section>

      {/* Publications */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="space-y-8">
          {publications.map((pub, idx) => (
            <motion.article
              key={pub.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="glass-card rounded-2xl p-8 md:p-10 border-gradient"
            >
              {/* Conference badge */}
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                  {pub.conference.includes("MDPI") ? "MDPI Publication" : "IEEE Xplore"}
                </span>
                <span className="text-xs text-slate-500">{pub.date}</span>
              </div>

              {/* Title */}
              <h2 className="text-xl md:text-2xl font-bold text-white mb-3 leading-snug">
                {pub.title}
              </h2>

              {/* Conference */}
              <p className="text-sm text-indigo-400 font-medium mb-4">
                {pub.conference}
              </p>

              {/* Authors */}
              <div className="mb-4">
                <span className="text-xs text-slate-500 uppercase tracking-wider">Authors: </span>
                <span className="text-sm text-slate-300">
                  {pub.authors.map((author, i) => (
                    <span key={i}>
                      {author === "Rishikeshwaran BR" ? (
                        <strong className="text-indigo-400">{author}</strong>
                      ) : (
                        author
                      )}
                      {i < pub.authors.length - 1 ? ", " : ""}
                    </span>
                  ))}
                </span>
              </div>

              {/* Abstract */}
              <div className="mb-6">
                <h4 className="text-xs text-slate-500 uppercase tracking-wider mb-2">Abstract</h4>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {pub.abstract}
                </p>
              </div>

              {/* DOI */}
              {pub.doi && (
                <div className="mb-6 p-3 rounded-lg bg-slate-900/50 border border-slate-800">
                  <span className="text-xs text-slate-500">DOI / Identifier: </span>
                  <code className="text-xs text-indigo-400 font-mono">{pub.doi}</code>
                </div>
              )}

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-6">
                {pub.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="px-2.5 py-1 text-xs font-medium bg-purple-500/10 text-purple-300 rounded-md border border-purple-500/20"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Actions */}
              {pub.doiUrl && (
                <div className="flex flex-wrap gap-3">
                  <GlassButton href={pub.doiUrl} variant="primary" external>
                    {pub.conference.includes("MDPI") ? "View MDPI Publication →" : "View on IEEE Xplore →"}
                  </GlassButton>
                </div>
              )}
            </motion.article>
          ))}
        </div>
      </section>

      <div className="section-divider max-w-2xl mx-auto" />

      {/* Related Work CTA */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="glass-card rounded-2xl p-8 text-center"
        >
          <h3 className="text-2xl font-bold text-white mb-4">
            Interested in my research?
          </h3>
          <p className="text-slate-400 max-w-lg mx-auto mb-8">
            My drone control system project combines AI/ML with autonomous UAV systems.
            Check out the full project details or get in touch to discuss collaborations.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <GlassButton href="/projects" variant="primary">
              View Related Projects
            </GlassButton>
            <GlassButton href="/contact" variant="secondary">
              Discuss Research
            </GlassButton>
          </div>
        </motion.div>
      </section>
    </PageWrapper>
  );
}
