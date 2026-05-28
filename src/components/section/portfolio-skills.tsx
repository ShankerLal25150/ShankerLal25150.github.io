"use client";

import { motion } from "framer-motion";

const skillCategories = [
  {
    title: "Programming",
    skills: ["Python", "Java", "C"],
    gradient: "from-purple-500 to-pink-500",
  },
  {
    title: "Machine Learning",
    skills: ["XGBoost", "Random Forest", "Logistic Regression", "Scikit-learn"],
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    title: "Data Analysis",
    skills: ["NumPy", "Pandas", "SQL", "Jupyter Notebook"],
    gradient: "from-green-500 to-emerald-500",
  },
  {
    title: "Tools & Technologies",
    skills: ["Git", "Linux", "MySQL", "ESP8266", "SFTP/SSH"],
    gradient: "from-orange-500 to-red-500",
  },
  {
    title: "Frameworks",
    skills: ["Spring Boot", "PyTorch", "TensorFlow"],
    gradient: "from-indigo-500 to-purple-500",
  },
];

export default function PortfolioSkills() {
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
              Skills
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-blue-500 mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="relative group">
                <div className={`absolute -inset-0.5 bg-gradient-to-r ${category.gradient} rounded-xl opacity-20 group-hover:opacity-40 transition-opacity duration-300 blur`} />
                <div className="relative bg-[#0B0D12] rounded-xl p-6 border border-gray-800">
                  <h3 className={`text-lg font-semibold bg-gradient-to-r ${category.gradient} bg-clip-text text-transparent mb-4`}>
                    {category.title}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, i) => (
                      <span
                        key={i}
                        className="px-3 py-1.5 bg-gray-800/50 rounded-lg text-sm text-gray-300 border border-gray-700 hover:border-gray-600 transition-colors"
                      >
                        {skill}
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