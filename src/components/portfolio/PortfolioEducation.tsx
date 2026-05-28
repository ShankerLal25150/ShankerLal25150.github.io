"use client";

import { motion } from "framer-motion";

const education = [
  {
    degree: "Bachelor of Science, Computer Science (Data Science Track)",
    institution: "University of Pécs",
    location: "Budapest, Hungary",
    period: "Sep 2023 – Jun 2026",
    courses: ["Deep Learning", "AI", "Data Structures", "Database Management", "Machine Learning", "Python", "Java", "Linux", "Statistics"],
    gradient: "from-purple-500 to-blue-500"
  }
];

export default function PortfolioEducation() {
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
              Education
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-blue-500 mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {education.map((edu, index) => (
            <motion.div
              key={edu.institution}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="relative group">
                <div className={`absolute -inset-0.5 bg-gradient-to-r ${edu.gradient} rounded-xl opacity-30 group-hover:opacity-60 transition-opacity duration-300 blur`} />
                <div className="relative bg-[#0B0D12] rounded-xl p-8 border border-gray-800 h-full">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-semibold text-white mb-2">{edu.degree}</h3>
                      <p className={`text-lg bg-gradient-to-r ${edu.gradient} bg-clip-text text-transparent font-medium`}>
                        {edu.institution}
                      </p>
                    </div>
                    <span className="inline-block px-3 py-1 bg-gray-800 rounded-full text-sm text-gray-300">
                      {edu.period}
                    </span>
                  </div>
                  <p className="text-sm text-gray-400 mb-4">{edu.location}</p>
                  <div className="flex flex-wrap gap-2">
                    {edu.courses.map((course, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-gray-800/50 rounded-full text-sm text-gray-300 border border-gray-700"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
