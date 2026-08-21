"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "Diabetes Prediction Using Machine Learning",
    type: "Final Year Thesis",
    description:
      "Developed machine learning models for diabetes prediction using large-scale, highly imbalanced datasets, with a focus on improving recall for potential diabetes cases.",
    highlights: [
      "Trained XGBoost, Random Forest, and Logistic Regression on approximately 100K clinical and 254K BRFSS records.",
      "Addressed severe class imbalance with ADASYN, class weighting, and threshold optimization.",
      "Achieved a Clinical AUC of 0.92 with 0.85 recall and BRFSS recall of 0.88.",
      "Applied hyperparameter tuning and evaluation strategies focused on identifying more potential diabetes cases.",
    ],
    technologies: [
      "Python",
      "XGBoost",
      "Random Forest",
      "Scikit-learn",
      "Pandas",
    ],
    github: "https://github.com/ShankerLal25150/FYPMachineLearning",
  },
  {
    title: "Air Quality Index Forecasting",
    type: "Data Science Internship",
    description:
      "Built an end-to-end data workflow for environmental data, transforming raw inputs into standardized 72-hour Air Quality Index forecasts and decision-ready outputs.",
    highlights: [
      "Built an automated data pipeline covering data ingestion, feature engineering, forecasting, and reporting.",
      "Automated model retraining and daily AQI reporting using Pandas and GitHub Actions.",
      "Developed an interactive Streamlit dashboard for forecast visualization and decision support.",
    ],
    technologies: [
      "Python",
      "Pandas",
      "XGBoost",
      "Streamlit",
      "GitHub Actions",
    ],
    github: "https://github.com/ShankerLal25150/aqi_prediction_Thar",
  },
  {
    title: "University Administration System",
    type: "Academic Project",
    description:
      "Built a Java and Spring Boot-based backend system for university administration, supporting student records, data management, and API-based workflows.",
    highlights: [
      "Developed a RESTful backend using Java and Spring Boot.",
      "Integrated MySQL for structured data storage and management.",
      "Implemented SQL queries for data handling, analysis, and reporting.",
      "Documented APIs with Swagger for easier testing and integration.",
    ],
    technologies: [
      "Java",
      "Spring Boot",
      "MySQL",
      "REST API",
      "Swagger",
    ],
    github:
      "https://github.com/ShankerLal25150/UniversityAdministrationAPI-JavaBackend",
  },
];

export default function PortfolioProjects() {
  return (
    <section
      id="projects"
      className="relative bg-[#f7f7f5] py-24 text-[#171717]"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-12">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="text-5xl font-semibold tracking-tight sm:text-6xl">
            Projects
          </h2>

          <p className="mt-4 text-lg text-neutral-500">
            Selected work and technical projects
          </p>
        </motion.div>

        {/* Projects */}
        <div className="border-t border-neutral-200">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
              }}
              className="grid gap-8 border-b border-neutral-200 py-10 lg:grid-cols-[200px_1fr]"
            >
              {/* Project Type */}
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-neutral-400">
                  {project.type}
                </p>
              </div>

              {/* Project Content */}
              <div className="relative">

                {/* GitHub Arrow */}
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${project.title} on GitHub`}
                  className="absolute right-0 top-0 text-neutral-400 transition-colors hover:text-black"
                >
                  <ArrowUpRight className="h-6 w-6" />
                </a>

                <h3 className="pr-12 text-2xl font-semibold tracking-tight sm:text-3xl">
                  {project.title}
                </h3>

                <p className="mt-4 max-w-4xl text-base leading-7 text-neutral-500 sm:text-lg">
                  {project.description}
                </p>

                {/* Highlights */}
                <ul className="mt-6 space-y-3">
                  {project.highlights.map((highlight, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-sm leading-6 text-neutral-500 sm:text-base"
                    >
                      <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-neutral-400" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                {/* Technologies */}
                <div className="mt-7 flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-full border border-neutral-200 bg-white px-3 py-1.5 text-xs text-neutral-500"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}