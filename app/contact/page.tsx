"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { PageWrapper, GlassButton } from "@/components/ui";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const getMailtoUrl = () => {
    const subjectText = encodeURIComponent(
      formData.subject.trim() || `Portfolio Inquiry from ${formData.name || "Visitor"}`
    );
    const bodyText = encodeURIComponent(
      `Hi Rishikeshwaran,\n\nName: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}\n\n---\nSent via Portfolio Contact Form`
    );
    return `mailto:rishiii22q@gmail.com?subject=${subjectText}&body=${bodyText}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Trigger direct mail client launch
    const mailtoLink = getMailtoUrl();
    window.location.href = mailtoLink;

    setSubmitted(true);
  };

  const handleCopy = () => {
    const fullText = `Name: ${formData.name}\nEmail: ${formData.email}\nSubject: ${formData.subject}\nMessage:\n${formData.message}`;
    navigator.clipboard.writeText(fullText);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const contactInfo = [
    {
      icon: "✉️",
      title: "Direct Email",
      value: "rishiii22q@gmail.com",
      link: "mailto:rishiii22q@gmail.com?subject=Portfolio%20Inquiry",
      badge: "Fastest Response",
    },
    {
      icon: "💼",
      title: "LinkedIn Profile",
      value: "linkedin.com/in/rishikeshwaranbr",
      link: "https://www.linkedin.com/in/rishikeshwaranbr",
      badge: "Open for Roles",
    },
    {
      icon: "🐙",
      title: "GitHub Repository",
      value: "github.com/rishikeshwaran",
      link: "https://github.com/rishikeshwaran",
      badge: "Code & Projects",
    },
    {
      icon: "📞",
      title: "Phone / WhatsApp",
      value: "+91 88707 90122",
      link: "tel:+918870790122",
      badge: "Direct Call",
    },
  ];

  return (
    <PageWrapper>
      {/* Header */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400 mb-3 block">
            Get In Touch
          </span>
          <h1 className="text-4xl md:text-5xl font-black text-white mb-4 leading-tight tracking-tight">
            Let&apos;s Build Something <span className="gradient-text">Exceptional</span>
          </h1>
          <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
            Have an open role, machine learning project, or analytical challenge in mind?
            Reach out directly—I reply promptly to all inquiries.
          </p>
        </motion.div>
      </section>

      {/* Contact Content */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Contact Channels */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-6"
          >
            <h2 className="text-xl font-bold text-white mb-6">Contact Channels</h2>

            <div className="space-y-4">
              {contactInfo.map((info, idx) => (
                <motion.a
                  key={idx}
                  href={info.link}
                  target={info.link.startsWith("mailto") || info.link.startsWith("tel") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  whileHover={{ x: 4 }}
                  className="glass-card rounded-2xl p-4 flex items-center justify-between border border-slate-800/80 hover:border-cyan-500/40 transition-all group"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-cyan-500/10 to-indigo-500/10 border border-cyan-500/20 flex items-center justify-center text-xl shrink-0 group-hover:scale-110 transition-transform">
                      {info.icon}
                    </div>
                    <div>
                      <div className="text-xs text-slate-400 uppercase tracking-wider">{info.title}</div>
                      <div className="text-sm font-semibold text-white group-hover:text-cyan-300 transition-colors">
                        {info.value}
                      </div>
                    </div>
                  </div>
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-slate-900 border border-slate-800 text-cyan-400 shrink-0">
                    {info.badge}
                  </span>
                </motion.a>
              ))}
            </div>

            {/* Availability Notice */}
            <div className="glass-card rounded-2xl p-6 border border-emerald-500/20 bg-emerald-950/10 mt-6">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <h3 className="text-sm font-bold text-white">Current Availability</h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Actively interviewing for full-time and project roles in <strong className="text-cyan-400">Data Analytics</strong>,{" "}
                <strong className="text-indigo-400">Data Science</strong>, <strong className="text-purple-400">ML Engineering</strong>, and{" "}
                <strong className="text-emerald-400">Computer Vision</strong>.
              </p>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <div className="glass-card rounded-3xl p-6 sm:p-8 border border-slate-800/80 relative">
              <h2 className="text-xl font-bold text-white mb-2">Direct Message Dispatch</h2>
              <p className="text-xs sm:text-sm text-slate-400 mb-6">
                Fill in the form below. Submitting will immediately prepare and deliver your inquiry to <span className="text-cyan-400 font-mono">rishiii22q@gmail.com</span>.
              </p>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="rounded-2xl p-8 text-center border border-emerald-500/30 bg-emerald-950/20"
                >
                  <div className="text-4xl mb-3">🚀</div>
                  <h3 className="text-lg font-bold text-white mb-2">
                    Inquiry Dispatched to Email
                  </h3>
                  <p className="text-sm text-slate-300 max-w-md mx-auto mb-6 leading-relaxed">
                    Your email client has been launched with the message pre-filled to <strong className="text-cyan-400">rishiii22q@gmail.com</strong>.
                    If your email client did not open automatically, you can send or copy your message below:
                  </p>

                  <div className="flex flex-wrap gap-3 justify-center">
                    <a
                      href={getMailtoUrl()}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-xs bg-cyan-500 text-slate-950 hover:bg-cyan-400 transition-colors shadow-lg shadow-cyan-500/20"
                    >
                      ✉️ Open Email App
                    </a>
                    <button
                      onClick={handleCopy}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-xs bg-slate-800 text-white hover:bg-slate-700 transition-colors border border-slate-700"
                    >
                      {copied ? "✓ Copied to Clipboard!" : "📋 Copy Message Text"}
                    </button>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-xs text-slate-400 hover:text-white transition-colors"
                    >
                      Edit Message
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                        Your Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-xl bg-slate-900/80 text-white border border-slate-800 focus:border-cyan-500 focus:outline-none focus:ring-1 focus:ring-cyan-500 text-sm transition-all"
                        placeholder="e.g. Alex Johnson"
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                        Your Email
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-xl bg-slate-900/80 text-white border border-slate-800 focus:border-cyan-500 focus:outline-none focus:ring-1 focus:ring-cyan-500 text-sm transition-all"
                        placeholder="alex@example.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                      Subject / Role Discussion
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-xl bg-slate-900/80 text-white border border-slate-800 focus:border-cyan-500 focus:outline-none focus:ring-1 focus:ring-cyan-500 text-sm transition-all"
                      placeholder="e.g. Data Analyst Opportunity / ML Project Collaboration"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                      Message Details
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="w-full px-4 py-3 rounded-xl bg-slate-900/80 text-white border border-slate-800 focus:border-cyan-500 focus:outline-none focus:ring-1 focus:ring-cyan-500 text-sm transition-all resize-none"
                      placeholder="Tell me about your project, timeline, or position details..."
                    />
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    type="submit"
                    className="w-full mt-2 py-3.5 px-6 rounded-xl font-bold text-sm bg-gradient-to-r from-cyan-500 via-indigo-600 to-purple-600 text-white shadow-lg shadow-cyan-500/20 hover:opacity-95 transition-all flex items-center justify-center gap-2"
                  >
                    <span>Send Message to rishiii22q@gmail.com</span>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </motion.button>

                  <p className="text-[11px] text-center text-slate-500 mt-2">
                    Secured direct routing to <span className="text-slate-400">rishiii22q@gmail.com</span> with zero third-party tracking.
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </section>
    </PageWrapper>
  );
}
