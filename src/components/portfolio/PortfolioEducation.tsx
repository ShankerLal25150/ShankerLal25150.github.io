"use client";

import { motion } from "framer-motion";

const education = {
  degree: "BSc, Computer Science",
  institution: "University of Pécs",
  location: "Pécs, Hungary",
  period: "Sep 2023 – Jun 2026",
  courses: [
    "Deep Learning",
    "Artificial Intelligence",
    "Data Structures",
    "Database Management",
    "Machine Learning",
    "Python",
    "Java",
    "Linux",
    "Statistics",
  ],
};

export default function PortfolioEducation() {
  return (
    <section id="education" className="relative py-24 sm:py-28">
      <div className="mx-auto w-full max-w-6xl px-6">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <h2 className="text-4xl font-semibold tracking-tight text-[#171717] sm:text-5xl dark:text-white">
            Education
          </h2>

          <div className="mx-auto mt-4 h-1 w-24 rounded-full bg-gradient-to-r from-purple-400 to-blue-500" />
        </motion.div>

        {/* Education card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="group relative"
        >
          {/* Subtle gradient glow */}
          <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-purple-500/10 via-blue-500/10 to-purple-500/10 opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-100" />

          <div className="relative overflow-hidden rounded-2xl border border-black/10 bg-white/70 p-7 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-9 dark:border-white/10 dark:bg-white/[0.03]">
            
            {/* Top row */}
            <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="mb-3 text-xs font-medium uppercase tracking-[0.18em] text-black/45 dark:text-white/45">
                  Education
                </p>

                <h3 className="max-w-2xl text-2xl font-semibold leading-tight tracking-tight text-[#171717] sm:text-3xl dark:text-white">
                  {education.degree}
                </h3>

                <p className="mt-4 text-lg font-medium text-purple-600 dark:text-purple-400">
                  {education.institution}
                </p>

                <p className="mt-2 text-sm text-black/55 dark:text-white/55">
                  {education.location}
                </p>
              </div>

              {/* Date */}
              <div className="shrink-0">
                <span className="inline-flex rounded-full border border-black/10 bg-black/[0.03] px-4 py-2 text-sm font-medium text-black/60 dark:border-white/10 dark:bg-white/[0.05] dark:text-white/60">
                  {education.period}
                </span>
              </div>
            </div>

            {/* Divider */}
            <div className="my-8 h-px w-full bg-black/10 dark:bg-white/10" />

            {/* Relevant coursework */}
            <div>
              <p className="mb-4 text-xs font-medium uppercase tracking-[0.18em] text-black/45 dark:text-white/45">
                Relevant Coursework
              </p>

              <div className="flex flex-wrap gap-2.5">
                {education.courses.map((course) => (
                  <span
                    key={course}
                    className="rounded-full border border-black/10 bg-black/[0.025] px-3.5 py-1.5 text-sm text-black/65 transition-colors hover:border-purple-300 hover:bg-purple-50 hover:text-purple-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-white/65 dark:hover:border-purple-500/40 dark:hover:bg-purple-500/10 dark:hover:text-purple-300"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}