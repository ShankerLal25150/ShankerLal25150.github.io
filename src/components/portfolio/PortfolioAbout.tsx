"use client";

import { motion } from "framer-motion";

const stats = [
  {
    value: "0.85",
    label: "Clinical Recall",
  },
  {
    value: "0.88",
    label: "BRFSS Recall",
  },
  {
    value: "350K+",
    label: "Records Analyzed",
  },
  {
    value: "3",
    label: "ML Models",
  },
];

export default function PortfolioAbout() {
  return (
    <section
      id="about"
      className="border-t border-neutral-200 bg-[#f7f7f5]"
    >
      <div className="mx-auto max-w-7xl px-6 py-24 md:px-10 lg:py-32">
        <div className="grid gap-16 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24">
          {/* Section label */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-neutral-500">
              About Me
            </p>

            <div className="mt-5 h-px w-16 bg-neutral-900" />

            <p className="mt-6 max-w-xs text-sm leading-6 text-neutral-500">
              Computer Science graduate focused on practical machine learning,
              data science, and software systems.
            </p>
          </motion.div>

          {/* Main content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <h2 className="max-w-4xl text-3xl font-medium leading-tight tracking-[-0.03em] text-neutral-900 md:text-5xl">
              I build practical{" "}
              <span className="font-semibold">data, machine learning,</span>{" "}
              and software systems that turn real-world problems into useful
              solutions.
            </h2>

            <div className="mt-10 max-w-3xl space-y-6 text-base leading-7 text-neutral-600 md:text-lg">
              <p>
                I recently completed my Bachelor of Science in Computer Science
                at the University of Pécs, Hungary, with a focus on Data
                Science and Machine Learning.
              </p>

              <p>
                My work combines machine learning, data analysis, software
                development, and practical automation. I enjoy taking a messy
                real-world problem, understanding the data behind it, and
                building a solution that can actually be used.
              </p>

              <p>
                My final-year thesis focused on{" "}
                <span className="font-medium text-neutral-900">
                  diabetes prediction on highly imbalanced datasets
                </span>
                , where I focused on improving recall so that more potential
                diabetes cases could be identified.
              </p>
            </div>

            {/* Stats */}
            <div className="mt-14 grid grid-cols-2 border-t border-neutral-300 md:grid-cols-4">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.4,
                    delay: 0.2 + index * 0.08,
                  }}
                  className={`py-7 ${
                    index > 0
                      ? "border-l border-neutral-300 pl-5 md:pl-7"
                      : ""
                  } ${
                    index >= 2
                      ? "border-t border-neutral-300 md:border-t-0"
                      : ""
                  }`}
                >
                  <p className="text-3xl font-semibold tracking-tight text-neutral-900 md:text-4xl">
                    {stat.value}
                  </p>

                  <p className="mt-2 text-xs font-medium uppercase tracking-[0.12em] text-neutral-500">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}