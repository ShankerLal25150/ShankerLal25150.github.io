"use client";

import { motion } from "framer-motion";
import { BriefcaseBusiness, MapPin } from "lucide-react";

const experiences = [
  {
    role: "Data Science Intern",
    company: "10Pearls",
    location: "Remote",
    date: "April 2026 — June 2026",
    description:
      "Worked on an end-to-end data workflow for environmental data and air-quality forecasting, taking the use case from raw data through to decision-ready output.",
    achievements: [
      "Built an end-to-end data pipeline transforming raw environmental data into a standardized 72-hour Air Quality Index (AQI) forecast, structuring the use case from raw data to decision-ready output.",
      "Automated data ingestion, feature engineering, and model retraining workflows using Pandas and GitHub Actions, reducing manual effort and standardizing the end-to-end process.",
      "Developed an interactive Streamlit dashboard and automated daily reporting for AQI forecasts, translating model output into actionable insights for non-technical stakeholders.",
    ],
  },
  {
    role: "Embedded Systems & Automation Intern",
    company:
      "Computing & Education Technology Centre, University of Pécs",
    location: "Pécs, Hungary",
    date: "February 2026 — April 2026",
    description:
      "Worked on IoT integration, Linux automation, and cross-system troubleshooting in a live operational environment.",
    achievements: [
      "Designed an event-driven IoT system with reliable failure handling, applying structured, diligent problem-solving to a live operational environment.",
      "Built an automated Linux-based file processing pipeline to standardize and scale a manual workflow into an end-to-end automated process.",
      "Diagnosed a cross-system integration issue between two platforms, resolved the root cause, and documented the solution for future reference and knowledge sharing.",
    ],
  },
];

export default function PortfolioExperience() {
  return (
    <section
      id="experience"
      className="bg-[#f7f7f5] px-6 py-24 text-[#171717] dark:bg-[#0f1012] dark:text-[#f5f5f5] sm:py-32"
    >
      <div className="mx-auto max-w-6xl">

        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mb-20 text-center"
        >
          <h2 className="text-5xl font-semibold tracking-[-0.04em] sm:text-6xl">
            Experience
          </h2>

          <p className="mt-3 text-lg text-black/45 dark:text-white/45">
            My professional journey
          </p>
        </motion.div>

        {/* =========================================================
            DESKTOP TIMELINE
            Hidden on mobile, visible from md and above
        ========================================================= */}
        <div className="relative hidden md:block">

          {/* Center timeline line */}
          <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-black/30 dark:bg-white/20" />

          <div className="space-y-24">
            {experiences.map((experience, index) => {
              const isLeft = index % 2 === 0;

              return (
                <motion.div
                  key={experience.role}
                  initial={{
                    opacity: 0,
                    y: 40,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  viewport={{
                    once: true,
                    amount: 0.15,
                  }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.15,
                  }}
                  className="relative grid grid-cols-2 gap-16"
                >
                  {/* Timeline icon */}
                  <div className="absolute left-1/2 top-8 z-20 flex h-16 w-16 -translate-x-1/2 items-center justify-center rounded-full border border-black/10 bg-[#f7f7f5] shadow-sm dark:border-white/10 dark:bg-[#0f1012]">
                    <BriefcaseBusiness className="h-7 w-7 text-[#171717] dark:text-white" />
                  </div>

                  {/* LEFT SIDE */}
                  <div
                    className={
                      isLeft
                        ? "col-start-1 row-start-1"
                        : "col-start-1 row-start-1 flex items-start justify-end"
                    }
                  >
                    {isLeft ? (
                      <ExperienceCard experience={experience} />
                    ) : (
                      <div className="pr-2 pt-10 text-right">
                        <p className="text-lg font-medium text-black/40 dark:text-white/40">
                          {experience.date}
                        </p>

                        <p className="mt-2 text-sm text-black/40 dark:text-white/40">
                          {experience.location}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* RIGHT SIDE */}
                  <div
                    className={
                      isLeft
                        ? "col-start-2 row-start-1 flex items-start justify-start"
                        : "col-start-2 row-start-1"
                    }
                  >
                    {isLeft ? (
                      <div className="pl-2 pt-10">
                        <p className="text-lg font-medium text-black/40 dark:text-white/40">
                          {experience.date}
                        </p>

                        <p className="mt-2 text-sm text-black/40 dark:text-white/40">
                          {experience.location}
                        </p>
                      </div>
                    ) : (
                      <ExperienceCard experience={experience} />
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* =========================================================
            MOBILE TIMELINE
            Only visible on mobile
        ========================================================= */}
        <div className="mt-16 space-y-10 md:hidden">
          {experiences.map((experience, index) => (
            <motion.div
              key={`mobile-${experience.role}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
              className="relative border-l border-black/20 pl-6 dark:border-white/20"
            >
              {/* Mobile timeline icon */}
              <div className="absolute -left-[17px] top-6 flex h-8 w-8 items-center justify-center rounded-full border border-black/10 bg-[#f7f7f5] dark:border-white/10 dark:bg-[#0f1012]">
                <BriefcaseBusiness className="h-4 w-4" />
              </div>

              {/* Date + Location */}
              <div className="mb-4">
                <p className="text-sm font-medium text-black/45 dark:text-white/45">
                  {experience.date}
                </p>

                <p className="mt-1 text-xs text-black/40 dark:text-white/40">
                  {experience.location}
                </p>
              </div>

              {/* Experience card */}
              <ExperienceCard experience={experience} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ExperienceCard({
  experience,
}: {
  experience: (typeof experiences)[number];
}) {
  return (
    <article className="w-full rounded-lg border border-black/10 bg-white p-7 shadow-[0_10px_30px_rgba(0,0,0,0.08)] dark:border-white/10 dark:bg-[#15171b] dark:shadow-none sm:p-8 md:max-w-[500px]">
      <h3 className="text-2xl font-semibold tracking-[-0.025em] sm:text-[27px]">
        {experience.role}
      </h3>

      <div className="mt-4 space-y-2">
        <p className="text-base font-medium text-black/65 dark:text-white/65">
          {experience.company}
        </p>

        <div className="flex items-center gap-2 text-sm text-black/45 dark:text-white/45">
          <MapPin className="h-4 w-4" />
          <span>{experience.location}</span>
        </div>
      </div>

      <p className="mt-6 text-base leading-7 text-black/60 dark:text-white/60">
        {experience.description}
      </p>

      <ul className="mt-6 space-y-4">
        {experience.achievements.map((achievement) => (
          <li
            key={achievement}
            className="flex items-start gap-3 text-sm leading-6 text-black/65 dark:text-white/65"
          >
            <span className="mt-[9px] h-1.5 w-1.5 flex-shrink-0 rounded-full bg-black/50 dark:bg-white/50" />

            <span>{achievement}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}