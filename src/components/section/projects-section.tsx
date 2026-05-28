"use client";

import { motion } from "framer-motion";
import GlowCard from "./GlowCard";

const projects = [
  {
    title: "Diabetes Prediction Using Machine Learning",
    type: "Final Year Thesis",
    description: "Developed ML models for clinical diabetes prediction on large-scale, imbalanced datasets.",
    highlights: [
      "Trained XGBoost, Random Forest, Logistic Regression on ~100K clinical & ~254K BRFSS records",
      "Tackled severe class imbalance (46:1 ratio) → achieved >200% recall improvement",
      "Key results: Clinical AUC 0.92, Recall 0.85 | BRFSS Recall 0.88 (from 0.28)",
      "Methods: ADASYN resampling, class weighting, hyperparameter tuning, threshold optimization"
    ],
    gradient: "from-purple-500 to-blue-500"
  },
  {
    title: "Internship: Embedded Systems & Automation",
    type: "Professional Experience",
    description: "Computing & Education Technology Centre, University of Pécs",
    highlights: [
      "SFTP Debugging: Fixed directory-handling bug between MySecureShell and Paramiko (root mapping issue)",
      "IoT Hardware: Built event-driven system with ESP8266 + physical switches triggering HTTP requests",
      "Automation Pipeline: Designed file-monitoring system (detect → process → send → delete)"
    ],
    gradient: "from-green-500 to-emerald-500"
  },
  {
    title: "University Administration System",
    type: "Academic Project",
    description: "Built a Java and Spring Boot-based university system for efficient student record and workflow management.",
    highlights: [
      "Integrated MySQL for secure data handling",
      "Employed SQL queries for analysis and reporting",
      "Documented APIs with Swagger for seamless integration"
    ],
    gradient: "from-orange-500 to-red-500"
  }
];

export default function PortfolioProjects() {
  return (
    <section className="py-20 relative">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-blue-500 mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="relative group h-full">
                <div className={`absolute -inset-0.5 bg-gradient-to-r ${project.gradient} rounded-xl opacity-30 group-hover:opacity-60 transition-opacity duration-300 blur`} />
                <div className="relative bg-[#0B0D12] rounded-xl p-8 border border-gray-800 h-full">
                  <span className={`inline-block px-3 py-1 bg-gradient-to-r ${project.gradient} rounded-full text-sm text-white font-medium mb-4`}>
                    {project.type}
                  </span>
                  <h3 className="text-xl font-semibold text-white mb-3">{project.title}</h3>
                  <p className="text-gray-300 mb-4">{project.description}</p>
                  <ul className="space-y-2">
                    {project.highlights.map((highlight, i) => (
                      <li key={i} className="flex items-start gap-2 text-gray-400 text-sm">
                        <span className={`mt-1.5 w-1.5 h-1.5 rounded-full bg-gradient-to-r ${project.gradient} flex-shrink-0`} />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
